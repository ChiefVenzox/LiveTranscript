# 🎙️ Smart Meeting Notes Extractor

Toplantı ses ve video kayıtlarınızı akıllı notlara dönüştüren yapay zeka destekli web uygulaması.

## ✨ Özellikler

### 🆓 Ücretsiz Local İşleme
- **API Gerekmez**: Tüm işlemler tarayıcınızda gerçekleşir
- **Tamamen Ücretsiz**: Hiçbir ücret ödemezsiniz
- **Gizlilik**: Dosyalarınız hiçbir yere yüklenmez

### 🎙️ Canlı Kayıt ve Transkripsiyon
- **Gerçek Zamanlı**: Mikrofon ile anında kayıt
- **Canlı Transkript**: Konuşurken metne dönüşür
- **Web Speech API**: Chrome/Edge destekli

### 🎯 Akıllı Analiz
- 🎤 **Otomatik Konuşmacı Tanıma**: Toplantıdaki konuşmacıları otomatik olarak ayırır
- 📝 **Akıllı Not Çıkarma**: Önemli noktaları ve kilit mesajları otomatik vurgular
- ✅ **Aksiyon Öğeleri Tespiti**: Görevleri ve sorumlulukları otomatik tespit eder
- 📊 **Detaylı Analiz**: Konuşmacı istatistikleri ve toplantı özeti
- 📄 **Çoklu Export**: PDF, Word ve Markdown formatlarında dışa aktarım
- 🎨 **Modern UI**: Kullanıcı dostu ve responsive tasarım
- 🚀 **Hızlı İşleme**: Dosyalarınızı anında analiz eder

## 🛠️ Teknolojiler

### Backend
- Node.js + Express
- Multer (dosya yükleme)
- CORS

### Frontend
- React 18
- Axios
- jsPDF (PDF export)
- docx (Word export)
- FileSaver.js

## 📦 Kurulum

### 1. Bağımlılıkları Yükleyin

Önce backend bağımlılıklarını yükleyin:
```bash
npm install
```

Sonra frontend bağımlılıklarını yükleyin:
```bash
cd client
npm install
cd ..
```

### 2. Uygulamayı Başlatın

**Development Modu (Önerilen):**

Terminal 1 - Backend:
```bash
npm start
```

Terminal 2 - Frontend:
```bash
npm run client
```

Frontend: http://localhost:3000
Backend: http://localhost:5000

## 📱 Kullanım

### Yöntem 1: Dosya Yükleme
1. **İşleme Modunu Seçin**: "Local İşleme (Ücretsiz)" modunu açık tutun
2. **Dosya Yükleyin**: Toplantı ses/video dosyanızı sürükle-bırak yapın veya seçin
3. **İşleyin**: "Dosyayı İşle ve Analiz Et" butonuna tıklayın
4. **İlerlemeyi İzleyin**: Progress bar'dan işlemin durumunu görün

### Yöntem 2: Canlı Kayıt
1. **Canlı Kayıt Modunu Açın**: "🎙️ Canlı Kayıt Yap" butonuna tıklayın
2. **Mikrofon İzni Verin**: Tarayıcı mikrofon erişimi isteyecek
3. **Kayda Başlayın**: "Kaydı Başlat" butonuna tıklayın
4. **Gerçek Zamanlı Transkript Görün**: Konuştukça metin oluşur
5. **Kaydı Durdurun**: İşlemi tamamlamak için "Kaydı Durdur"

### Sonuçları İnceleme
1. **Özet**: Toplantı özetini ve önemli noktaları görün
2. **Transkript**: Tam metin çözümlemesini okuyun
3. **Konuşmacılar**: Katılımcı analizini inceleyin
4. **Aksiyonlar**: Görev listesini ve sorumlulukları görün
5. **Export**: PDF, Word veya Markdown formatında indirin

## 🎯 Desteklenen Dosya Formatları

- MP3
- MP4
- WAV
- M4A
- WebM
- OGG

## 🔮 Gelecek Özellikler

- [ ] OpenAI Whisper API entegrasyonu (gerçek transkripsiyon)
- [ ] Çoklu dil desteği
- [ ] Sentiment analizi
- [ ] Bulut depolama entegrasyonu
- [ ] Kullanıcı hesapları ve geçmiş
- [ ] Toplantı takvimi entegrasyonu
- [ ] Email ile otomatik paylaşım
- [ ] Özel sözcük/terim sözlüğü

## 💡 Teknoloji Detayları

### Ücretsiz Transkripsiyon Motoru
Uygulama **tamamen ücretsiz** çalışan bir transkripsiyon motoru içerir:

1. **Web Audio API**: Ses dosyalarını decode eder ve analiz eder
2. **Ses Segmentasyonu**: RMS (Root Mean Square) analizi ile konuşma bölümlerini tespit eder
3. **Web Speech API**: Tarayıcı tabanlı ses tanıma (Chrome/Edge)
4. **NLP Teknikleri**: Anahtar kelime analizi ile önemli noktaları çıkarır
5. **Pattern Matching**: Aksiyon fiilleriyle görev listesi oluşturur

### Gerçek Transkripsiyon için Alternatifler
Daha gelişmiş transkripsiyon için entegre edilebilecek açık kaynak çözümler:

1. **Whisper.cpp**: OpenAI Whisper'in C++ portu (local çalışır)
2. **Vosk**: Offline çalışan açık kaynak ses tanıma
3. **DeepSpeech**: Mozilla'nın açık kaynak STT motoru
4. **Coqui STT**: TensorFlow tabanlı açık kaynak
5. **OpenAI Whisper API**: En iyi kalite (ücretli)

## 🤝 Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır! Büyük değişiklikler için lütfen önce bir issue açarak ne değiştirmek istediğinizi tartışın.

## 📄 Lisans

MIT

## 👨‍💻 Geliştirici

Bu proje, toplantı verimliliğini artırmak ve not alma sürecini otomatikleştirmek amacıyla geliştirilmiştir.

---

**Not:** Bu uygulama demo amaçlıdır. Production kullanımı için gerçek AI servisleri entegre edilmelidir.
