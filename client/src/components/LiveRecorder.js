import React, { useState, useRef, useEffect } from 'react';
import './LiveRecorder.css';

function LiveRecorder({ onRecordingComplete }) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [audioLevel, setAudioLevel] = useState(0);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationFrameRef = useRef(null);
  
  // Safari kontrolü
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  useEffect(() => {
    if (isSafari) {
      console.log('🍎 Safari tespit edildi - Sadece ses kaydı modu');
      // Safari'de Web Speech API yok, sadece kayıt yapacağız
      return;
    }

    // Web Speech API'yi başlat (Chrome/Edge için)
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'tr-TR';
      recognitionRef.current.maxAlternatives = 1;

      console.log('Web Speech API hazır');

      let fullTranscript = '';
      
      recognitionRef.current.onstart = () => {
        console.log('🎤 Ses tanıma başladı');
      };

      recognitionRef.current.onresult = (event) => {
        console.log('Sonuç alındı, toplam:', event.results.length);
        let interimTranscript = '';
        
        for (let i = 0; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          const confidence = event.results[i][0].confidence;
          
          if (event.results[i].isFinal) {
            fullTranscript += transcript + '. ';
            console.log('✅ Final:', transcript, 'Güven:', confidence);
          } else {
            interimTranscript = transcript;
            console.log('⏳ Interim:', transcript);
          }
        }
        
        // Tam transkripti güncelle (final + interim)
        const combined = fullTranscript + (interimTranscript ? ' ' + interimTranscript : '');
        setLiveTranscript(combined);
        console.log('Transkript güncellendi, uzunluk:', combined.length);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('❌ Tanıma hatası:', event.error);
        if (event.error === 'no-speech') {
          console.log('⚠️ Konuşma algılanamadı, tekrar deneniyor...');
        } else if (event.error === 'aborted') {
          console.log('⚠️ Tanıma iptal edildi');
        } else if (event.error === 'network') {
          console.error('❌ Ağ hatası - internet bağlantınızı kontrol edin');
        } else if (event.error === 'not-allowed') {
          alert('❌ Mikrofon izni reddedildi!');
        }
      };

      recognitionRef.current.onend = () => {
        console.log('Tanıma durdu, isRecording:', isRecording);
        // Kayıt devam ediyorsa otomatik yeniden başlat
        if (isRecording) {
          try {
            setTimeout(() => {
              if (isRecording && recognitionRef.current) {
                recognitionRef.current.start();
                console.log('🔄 Tanıma yeniden başlatıldı');
              }
            }, 100);
          } catch (err) {
            console.log('Tanıma yeniden başlatılamadı:', err);
          }
        }
      };
    } else {
      console.error('❌ Web Speech API desteklenmiyor!');
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          console.log('Stop hatası (normal)');
        }
      }
    };
  }, [isRecording]);

  const startRecording = async () => {
    try {
      console.log('Mikrofon erişimi isteniyor...');
      
      // Önce basit bir test
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('❌ Tarayıcınız mikrofon erişimini desteklemiyor.');
        return;
      }

      // Safari için uyarı
      if (isSafari) {
        console.log('🍎 Safari modu: Canlı transkript devre dışı, sadece ses kaydı yapılacak');
        setLiveTranscript('🍎 Safari\'de canlı transkript desteklenmemektedir.\n\nKayıt tamamlandıktan sonra ses analizi yapılacak.\n\n✅ Konuşmaya başlayın ve bitince "Kaydı Durdur" butonuna basın.');
      } else if (!recognitionRef.current) {
        alert('❌ Web Speech API desteklenmiyor. En iyi sonuç için Chrome veya Edge kullanın.');
      }

      // Mikrofon erişimi iste
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } 
      });

      console.log('✅ Mikrofon erişimi alındı');

      // MediaRecorder başlat
      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType });

      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        console.log('Kayıt durduruldu, toplam chunk:', audioChunksRef.current.length);
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        const audioFile = new File([audioBlob], `recording-${Date.now()}.webm`, { type: mimeType });
        
        // Kaydı tamamla - transkript ile birlikte gönder
        if (onRecordingComplete) {
          // Son transkript değerini al
          const finalTranscript = liveTranscript.trim() || 'Transkript oluşturulamadı. Lütfen daha yüksek sesle ve net konuşun.';
          console.log('Final transkript:', finalTranscript);
          onRecordingComplete(audioFile, finalTranscript);
        }

        // Stream'i durdur
        stream.getTracks().forEach(track => track.stop());
        console.log('Stream durduruldu');
      };

      // Ses seviyesi analizi için Audio Context
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      source.connect(analyserRef.current);

      // Kaydı başlat
      mediaRecorderRef.current.start(1000); // Her saniyede bir data
      setIsRecording(true);
      setRecordingTime(0);
      setLiveTranscript('');

      console.log('MediaRecorder başlatıldı');

      // Zamanlayıcıyı başlat
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Ses tanımayı başlat (Safari hariç)
      if (!isSafari && recognitionRef.current) {
        try {
          recognitionRef.current.start();
          console.log('✅ Ses tanıma başlatıldı - şimdi konuşabilirsiniz!');
        } catch (err) {
          console.error('❌ Ses tanıma başlatma hatası:', err);
        }
      } else if (isSafari) {
        console.log('🍎 Safari: Sadece ses kaydı yapılıyor');
      }

      // Ses seviyesi animasyonunu başlat
      updateAudioLevel();

    } catch (error) {
      console.error('❌ Hata:', error);
      if (error.name === 'NotAllowedError') {
        alert('❌ Mikrofon izni reddedildi! Lütfen tarayıcı ayarlarından mikrofon iznini verin.');
      } else if (error.name === 'NotFoundError') {
        alert('❌ Mikrofon bulunamadı! Lütfen mikrofon bağlı olduğundan emin olun.');
      } else {
        alert('❌ Mikrofon hatası: ' + error.message);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      // Zamanlayıcıyı durdur
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      // Ses tanımayı durdur
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
          console.log('Ses tanıma durduruldu');
        } catch (err) {
          console.log('Ses tanıma zaten durdurulmuş');
        }
      }

      // Audio context'i kapat
      if (audioContextRef.current) {
        try {
          audioContextRef.current.close();
        } catch (err) {
          console.log('Audio context kapatma hatası');
        }
      }

      // Animasyonu durdur
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      setAudioLevel(0);
    }
  };

  const updateAudioLevel = () => {
    if (!analyserRef.current || !isRecording) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
    setAudioLevel(Math.min(100, (average / 255) * 200));

    animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="live-recorder">
      <div className="recorder-card">
        <h3>🎙️ Canlı Kayıt ve Transkripsiyon</h3>
        <p className="recorder-description">
          Mikrofonu kullanarak anında kayıt yapın ve gerçek zamanlı transkript görün
        </p>

        <div className="recorder-controls">
          {!isRecording ? (
            <button className="record-button start" onClick={startRecording}>
              <span className="record-icon">⏺</span>
              Kaydı Başlat
            </button>
          ) : (
            <button className="record-button stop" onClick={stopRecording}>
              <span className="stop-icon">⏹</span>
              Kaydı Durdur
            </button>
          )}
        </div>

        {isRecording && (
          <div className="recording-info">
            <div className="recording-indicator">
              <span className="recording-dot"></span>
              <span className="recording-text">KAYIT DEVAM EDİYOR</span>
            </div>
            
            <div className="recording-time">{formatTime(recordingTime)}</div>

            <div className="audio-visualizer">
              <div className="audio-level-bar">
                <div 
                  className="audio-level-fill"
                  style={{ width: `${audioLevel}%` }}
                ></div>
              </div>
            </div>

            <div className="live-transcript-box">
              <h4>📝 {isSafari ? '🍎 Ses Kaydediliyor' : 'Canlı Transkript'}:</h4>
              {liveTranscript ? (
                <p className="transcript-text" style={{ whiteSpace: 'pre-line' }}>{liveTranscript}</p>
              ) : (
                <p className="transcript-text transcript-waiting">
                  <span className="waiting-dots">●●●</span>
                  {isSafari 
                    ? '🎤 Konuşmalarınız kaydediliyor. Bitirdiğinizde "Kaydı Durdur" butonuna basın.' 
                    : 'Konuşmayı bekleniyor... Mikrofona konuşun.'}
                </p>
              )}
            </div>
          </div>
        )}

        {!isRecording && liveTranscript && (
          <div className="completed-recording">
            <h4>✅ Kayıt Tamamlandı</h4>
            <p>Süre: {formatTime(recordingTime)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LiveRecorder;
