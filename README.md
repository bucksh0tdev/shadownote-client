# shadownote-client

> Anonim itiraflar için mobil odaklı, gerçek zamanlı akış arayüzü. ⚡️

[![stars](https://img.shields.io/github/stars/bucksh0tdev/shadownote-client?style=social)](https://github.com/bucksh0tdev/shadownote-client)
[![issues](https://img.shields.io/github/issues/bucksh0tdev/shadownote-client)](https://github.com/bucksh0tdev/shadownote-client/issues)
[![last-commit](https://img.shields.io/github/last-commit/bucksh0tdev/shadownote-client)](https://github.com/bucksh0tdev/shadownote-client/commits/main)
[![react](https://img.shields.io/badge/react-18-61dafb)](https://react.dev)
[![tailwind](https://img.shields.io/badge/tailwind-3-38bdf8)](https://tailwindcss.com)

## ✨ Öne Çıkanlar
- WebSocket ile gerçek zamanlı güncellemeler
- Mobil-öncelikli arayüz ve akıcı animasyonlar
- Anonim gönderi akışı ve doğrulama
- Canlı online sayacı ve popüler sıralama

## 🧭 Mimari Akış
- Mobil istemci → WebSocket bağlantısı
- Sunucudan gelen akış → React render
- Kullanıcı aksiyonları → WS mesajları

## ⚙️ Kurulum
1. `.env.example` dosyasını `.env` olarak kopyala.
2. Bağımlılıkları yükle.
```bash
npm install
```
3. Dev sunucuyu başlat.
```bash
npm start
```

## 🔧 Ortam Değişkenleri
- `REACT_APP_API_URL` Backend HTTP base URL
- `REACT_APP_WS_URL` Backend WebSocket URL
- `REACT_APP_DEV_WS_URL` Opsiyonel dev WebSocket URL
- `REACT_APP_DEV` `true` veya `false`
- `REACT_APP_INSTAGRAM_URL` Header sosyal link

## 📁 Proje Yapısı
- `src/shadow` Ekranlar ve yerleşimler
- `src/utils` Yardımcılar, auth ve WS yardımcıları
- `src/config.js` Env config

## 📸 Ekran Görüntüleri
<img src="assets/image_1.jpeg" alt="ShadowNote Ekran 1" width="360" />
<img src="assets/image_2.jpeg" alt="ShadowNote Ekran 2" width="360" />

## 🛡️ Güvenlik Notu
- Secret ve URL değerleri `.env` içindedir.
- Repo içinde hassas bilgi tutulmaz.

## 🗺️ Yol Haritası
- İçerik moderasyonu ve raporlama akışı
- Akış performans optimizasyonları
- Daha zengin animasyon ve haptik geri bildirim

## 🤝 Katkı
- Issue açarak öneri bırakabilirsin.
- PR'larda mevcut kod stilini koru.

## 🔗 İlgili Repo
- Backend: `shadownote-backend`

## 📄 Lisans
- MIT
