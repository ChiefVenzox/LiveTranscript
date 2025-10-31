const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('client/build'));

// Upload klasörünü oluştur
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Multer konfigürasyonu
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /mp3|mp4|wav|m4a|webm|ogg/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb('Error: Sadece ses ve video dosyaları kabul edilir!');
        }
    }
});

// Mock AI işleme fonksiyonu (gerçek uygulamada OpenAI Whisper API kullanılabilir)
function processAudioFile(filename) {
    // Simüle edilmiş transkripsiyon ve analiz
    return {
        transcript: "Bu bir örnek toplantı kaydıdır. Proje hakkında önemli kararlar alındı.\n\nAhmet: Merhaba herkese, bugünkü toplantımızda yeni ürün lansmanını konuşacağız.\n\nAyşe: Harika! Pazarlama stratejimizi gözden geçirmeliyiz.\n\nMehmet: Bütçe konusunda endişelerim var. Detaylı bir analiz yapmalıyız.\n\nAhmet: Kabul, bu hafta sonu bir rapor hazırlayalım.\n\nAyşe: Ben sosyal medya kampanyasını üstlenebilirim.\n\nMehmet: Ben de mali analizi yapacağım. Cuma gününe kadar tamamlarım.",
        speakers: [
            { name: "Ahmet", role: "Proje Yöneticisi", talkTime: "45%" },
            { name: "Ayşe", role: "Pazarlama Müdürü", talkTime: "35%" },
            { name: "Mehmet", role: "Mali Müşavir", talkTime: "20%" }
        ],
        keyPoints: [
            "Yeni ürün lansmanı planlanıyor",
            "Pazarlama stratejisi gözden geçirilecek",
            "Bütçe analizi gerekli",
            "Hafta sonu rapor hazırlanacak"
        ],
        actionItems: [
            {
                task: "Detaylı mali analiz raporu hazırla",
                assignedTo: "Mehmet",
                deadline: "Cuma"
            },
            {
                task: "Sosyal medya kampanyası planla",
                assignedTo: "Ayşe",
                deadline: "Bu hafta"
            },
            {
                task: "Hafta sonu toplantı raporu hazırla",
                assignedTo: "Tüm Ekip",
                deadline: "Hafta Sonu"
            }
        ],
        summary: "Yeni ürün lansmanı için planlama toplantısı yapıldı. Pazarlama ve bütçe stratejileri ele alındı. Ekip üyeleri görevlerini üstlendi ve son tarihler belirlendi.",
        duration: "15:30",
        date: new Date().toLocaleDateString('tr-TR')
    };
}

// API Routes
app.post('/api/upload', upload.single('audioFile'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Dosya yüklenmedi!' });
        }

        // Dosyayı işle
        const result = processAudioFile(req.file.filename);
        
        res.json({
            success: true,
            filename: req.file.filename,
            originalName: req.file.originalname,
            data: result
        });

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Dosya işlenirken hata oluştu!' });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server çalışıyor!' });
});

// Serve React app
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server ${PORT} portunda çalışıyor!`);
});
