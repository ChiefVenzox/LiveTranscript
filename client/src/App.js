import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import FileUpload from './components/FileUpload';
import Results from './components/Results';
import Header from './components/Header';
import InfoBanner from './components/InfoBanner';
import transcriptionEngine from './utils/transcriptionEngine';

function App() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState({ percent: 0, message: '' });
  const [useLocalProcessing, setUseLocalProcessing] = useState(true);

  const handleFileUpload = async (file, liveTranscript = null) => {
    setLoading(true);
    setError(null);
    setResults(null);
    setProgress({ percent: 0, message: 'Başlıyor...' });

    try {
      if (useLocalProcessing) {
        // Local işleme - API kullanmadan
        const data = await transcriptionEngine.analyzeFullMeeting(
          file,
          (percent, message) => {
            setProgress({ percent, message });
          },
          liveTranscript // Canlı kayıt transkriptini geçir
        );
        setResults(data);
      } else {
        // Server işleme - API ile
        const formData = new FormData();
        formData.append('audioFile', file);

        const response = await axios.post('/api/upload', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        setResults(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Bir hata oluştu!');
    } finally {
      setLoading(false);
      setProgress({ percent: 0, message: '' });
    }
  };

  const handleLiveRecording = (file, transcript) => {
    // Canlı kayıt tamamlandığında
    handleFileUpload(file, transcript);
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
  };

  return (
    <div className="App">
      <Header />
      
      <main className="container">
        {!results && !loading && (
          <>
            <InfoBanner />
            
            <div className="processing-mode">
              <label className="mode-toggle">
                <input
                  type="checkbox"
                  checked={useLocalProcessing}
                  onChange={(e) => setUseLocalProcessing(e.target.checked)}
                />
                <span className="mode-label">
                  {useLocalProcessing ? '🔒 Local İşleme (Ücretsiz)' : '☁️ Sunucu İşleme'}
                </span>
              </label>
              <p className="mode-description">
                {useLocalProcessing 
                  ? 'Dosyanız tamamen bilgisayarınızda işlenir. Hiçbir API kullanılmaz.'
                  : 'Dosya sunucuya yüklenir ve işlenir. API kullanımı gerektirir.'}
              </p>
            </div>
            <FileUpload 
              onUpload={handleFileUpload} 
              error={error}
              onLiveRecording={handleLiveRecording}
            />
          </>
        )}

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <h2>Dosyanız işleniyor...</h2>
            <p>{progress.message || 'Ses kaydınız analiz ediliyor, lütfen bekleyin.'}</p>
            {progress.percent > 0 && (
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${progress.percent}%` }}>
                  <span className="progress-text">{progress.percent}%</span>
                </div>
              </div>
            )}
          </div>
        )}

        {results && (
          <Results data={results} onReset={handleReset} />
        )}
      </main>

      <footer className="footer">
        <p>© 2025 Smart Meeting Notes Extractor - Tüm hakları saklıdır</p>
      </footer>
    </div>
  );
}

export default App;
