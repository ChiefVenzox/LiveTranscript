import React, { useState } from 'react';
import './Results.css';
import { exportToPDF, exportToWord, exportToMarkdown } from '../utils/exportUtils';

function Results({ data, onReset }) {
  const [activeTab, setActiveTab] = useState('summary');

  const handleExport = (format) => {
    switch(format) {
      case 'pdf':
        exportToPDF(data);
        break;
      case 'word':
        exportToWord(data);
        break;
      case 'markdown':
        exportToMarkdown(data);
        break;
      default:
        break;
    }
  };

  return (
    <div className="results-container">
      <div className="results-header">
        <div className="results-title">
          <h2>📊 Toplantı Analizi Tamamlandı!</h2>
          <div className="results-meta">
            <span>📅 {data.date}</span>
            <span>⏱️ Süre: {data.duration}</span>
          </div>
        </div>
        <button className="new-upload-button" onClick={onReset}>
          ➕ Yeni Dosya Yükle
        </button>
      </div>

      <div className="export-buttons">
        <button onClick={() => handleExport('pdf')} className="export-btn pdf">
          📄 PDF İndir
        </button>
        <button onClick={() => handleExport('word')} className="export-btn word">
          📝 Word İndir
        </button>
        <button onClick={() => handleExport('markdown')} className="export-btn markdown">
          📋 Markdown İndir
        </button>
      </div>

      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          📋 Özet
        </button>
        <button 
          className={`tab ${activeTab === 'transcript' ? 'active' : ''}`}
          onClick={() => setActiveTab('transcript')}
        >
          📝 Transkript
        </button>
        <button 
          className={`tab ${activeTab === 'speakers' ? 'active' : ''}`}
          onClick={() => setActiveTab('speakers')}
        >
          👥 Konuşmacılar
        </button>
        <button 
          className={`tab ${activeTab === 'actions' ? 'active' : ''}`}
          onClick={() => setActiveTab('actions')}
        >
          ✅ Aksiyonlar
        </button>
      </div>

      <div className="results-content">
        {activeTab === 'summary' && (
          <div className="tab-content">
            <div className="summary-card">
              <h3>📌 Toplantı Özeti</h3>
              <p className="summary-text">{data.summary}</p>
            </div>

            <div className="key-points-card">
              <h3>🔑 Önemli Noktalar</h3>
              <ul className="key-points-list">
                {data.keyPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'transcript' && (
          <div className="tab-content">
            <div className="transcript-card">
              <h3>📜 Tam Transkript</h3>
              <div className="transcript-text">
                {data.transcript.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'speakers' && (
          <div className="tab-content">
            <div className="speakers-grid">
              {data.speakers.map((speaker, index) => (
                <div key={index} className="speaker-card">
                  <div className="speaker-avatar">
                    {speaker.name.charAt(0)}
                  </div>
                  <h4>{speaker.name}</h4>
                  <p className="speaker-role">{speaker.role}</p>
                  <div className="talk-time">
                    <div className="talk-time-bar">
                      <div 
                        className="talk-time-fill"
                        style={{ width: speaker.talkTime }}
                      ></div>
                    </div>
                    <span>{speaker.talkTime} Konuşma Süresi</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'actions' && (
          <div className="tab-content">
            <div className="actions-card">
              <h3>✅ Aksiyon Öğeleri</h3>
              <div className="actions-list">
                {data.actionItems.map((action, index) => (
                  <div key={index} className="action-item">
                    <div className="action-checkbox">
                      <input type="checkbox" id={`action-${index}`} />
                      <label htmlFor={`action-${index}`}></label>
                    </div>
                    <div className="action-details">
                      <h4>{action.task}</h4>
                      <div className="action-meta">
                        <span className="assigned-to">👤 {action.assignedTo}</span>
                        <span className="deadline">📅 {action.deadline}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Results;
