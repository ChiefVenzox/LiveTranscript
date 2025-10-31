import React, { useState, useRef } from 'react';
import './FileUpload.css';
import LiveRecorder from './LiveRecorder';

function FileUpload({ onUpload, error, onLiveRecording }) {
  const [showRecorder, setShowRecorder] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'video/mp4', 'video/webm', 'audio/ogg'];
    const validExtensions = ['.mp3', '.mp4', '.wav', '.m4a', '.webm', '.ogg'];
    
    const hasValidExtension = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    
    if (validTypes.includes(file.type) || hasValidExtension) {
      setSelectedFile(file);
    } else {
      alert('Lütfen geçerli bir ses veya video dosyası seçin (MP3, MP4, WAV, M4A, WebM, OGG)');
    }
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="upload-container">
      <div className="upload-card">
        <div className="upload-header">
          <h2>🎯 Toplantı Kaydınızı Yükleyin</h2>
          <p>Ses veya video dosyanızı yükleyin, biz gerisini halledelim!</p>
        </div>

        <div
          className={`upload-area ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,video/*,.mp3,.mp4,.wav,.m4a,.webm,.ogg"
            onChange={handleChange}
            style={{ display: 'none' }}
          />

          {!selectedFile ? (
            <div className="upload-content">
              <div className="upload-icon">📁</div>
              <h3>Dosyayı sürükleyin veya tıklayın</h3>
              <p>MP3, MP4, WAV, M4A, WebM, OGG formatları desteklenir</p>
              <button className="browse-button" onClick={onButtonClick}>
                Dosya Seç
              </button>
            </div>
          ) : (
            <div className="file-selected">
              <div className="file-icon">✅</div>
              <div className="file-info">
                <h3>{selectedFile.name}</h3>
                <p>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button className="change-button" onClick={onButtonClick}>
                Değiştir
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {selectedFile && (
          <button className="process-button" onClick={handleSubmit}>
            <span>🚀</span> Dosyayı İşle ve Analiz Et
          </button>
        )}

        <div className="features">
          <div className="feature">
            <span className="feature-icon">🎤</span>
            <h4>Konuşmacı Tanıma</h4>
            <p>Otomatik konuşmacı ayrımı</p>
          </div>
          <div className="feature">
            <span className="feature-icon">📝</span>
            <h4>Akıllı Notlar</h4>
            <p>Önemli noktaları vurgular</p>
          </div>
          <div className="feature">
            <span className="feature-icon">✅</span>
            <h4>Aksiyon Öğeleri</h4>
            <p>Görevleri otomatik tespit</p>
          </div>
          <div className="feature">
            <span className="feature-icon">📄</span>
            <h4>Export</h4>
            <p>PDF, Word, Markdown</p>
          </div>
        </div>

        <div className="divider">
          <span>VEYA</span>
        </div>

        <button 
          className="live-record-toggle"
          onClick={() => setShowRecorder(!showRecorder)}
        >
          {showRecorder ? '📁 Dosya Yüklemeye Dön' : '🎙️ Canlı Kayıt Yap'}
        </button>

        {showRecorder && (
          <LiveRecorder 
            onRecordingComplete={(file, transcript) => {
              if (onLiveRecording) {
                onLiveRecording(file, transcript);
              } else {
                onUpload(file, transcript);
              }
              setShowRecorder(false);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default FileUpload;
