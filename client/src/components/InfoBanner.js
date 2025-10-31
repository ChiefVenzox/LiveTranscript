import React from 'react';
import './InfoBanner.css';

function InfoBanner() {
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  
  return (
    <div className="info-banner">
      <div className="info-content">
        <span className="info-icon">{isSafari ? '🍎' : '💡'}</span>
        <div className="info-text">
          {isSafari ? (
            <>
              <h4>🍎 Safari Kullanıcısı</h4>
              <p>
                Safari'de canlı transkripsiyon desteklenmemektedir. 
                <strong> 🎙️ Canlı Kayıt</strong> ile konuşmalarınızı kaydedebilir, 
                kayıt sonunda ses analizi yapılır. En iyi transkripsiyon için 
                <strong> Chrome</strong> kullanmanızı öneririz.
              </p>
            </>
          ) : (
            <>
              <h4>En İyi Sonuç İçin:</h4>
              <p>
                <strong>🎙️ Canlı Kayıt</strong> özelliğini kullanın. 
                Chrome tarayıcısında mikrofon ile gerçek zamanlı transkripsiyon yapılır.
                Dosya yükleme sadece ses analizi yapar.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default InfoBanner;
