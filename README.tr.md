# Party Photos

🇹🇷 Türkçe &nbsp;|&nbsp; 🇬🇧 [English](README.md)

Parti ve etkinlikler için basit bir fotoğraf paylaşım duvarı. Misafirler bir QR kodu okutup telefonlarından siteyi açar, fotoğraflarını doğrudan yükler — herkes ortak galerinin anlık olarak büyüdüğünü görür.

## Kimler için

Düğün, doğum günü, parti gibi bir etkinlik düzenleyip misafirlerin uygulama indirmeden, tek bir kişinin telefonuna veya grup sohbetine bağımlı kalmadan fotoğrafları tek bir yerde toplamasını isteyen herkes için.

## Nasıl çalışır

- **Misafirler** siteyi açar, fotoğraf yükler (istersen kısa bir açıklama ekleyerek), galerinin canlı büyüdüğünü görür.
- **Fotoğraflar [Cloudinary](https://cloudinary.com)'de saklanır**, sunucunun kendisinde değil — bu sayede redeploy'larda fotoğraflar kaybolmaz, ayrıca ücretsiz görsel optimizasyonu (thumbnail, format dönüşümü) hazır gelir.
- **Admin** (etkinlik sahibi) `/admin` sayfasına gizli bir anahtarla giriş yapıp galeriyi inceleyebilir, uygunsuz fotoğrafları kaldırabilir. Kaldırma işlemi *soft delete*'tir — fotoğraf kalıcı olarak silinmez, Cloudinary'de bir arşiv klasörüne taşınır.

## Admin paneli (`/admin`)

- `ADMIN_SECRET` değeriyle giriş yapılır (bir kez girilir, sunucu tarafında doğrulanır).
- Yüklenen tüm fotoğraflar açıklamalarıyla birlikte tek ekranda görüntülenir.
- Bir fotoğraf genel galeriden kaldırılabilir — kalıcı olarak silinmez, Cloudinary'de arşivlenir, gerekirse manuel olarak geri alınabilir.

## Auth & credential bilgisi

Bu repoda hiçbir yerde hardcoded bir credential yok — her şey çalışma zamanında ortam değişkenlerinden okunuyor. Kendi kopyanı çalıştırmak için:

1. `.env.example` dosyasını `.env` olarak kopyala ve değerleri doldur:
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — [Cloudinary panelinden](https://cloudinary.com/console) alınır.
   - `ADMIN_SECRET` — kendi belirleyeceğin herhangi bir gizli metin; `/admin` sayfasını korur.
2. `.env` dosyasını asla commit'leme — zaten `.gitignore` içinde tanımlı.

## Misafirler için QR kod

Vercel'e deploy ettikten sonra sitenin linkini bir QR koda çevirip (herhangi bir ücretsiz QR üretici yeterli) masa kartına veya tabelaya bastırabilirsin. Misafirler telefon kamerasıyla okuttuğunda doğrudan yükleme sayfasına düşer — uygulama indirmeye, link yazmaya gerek kalmaz.

## Teknoloji

Node.js, Express, Cloudinary (depolama + görsel teslimatı). [Vercel](https://vercel.com) üzerinde yayında.

## Yerel geliştirme

```bash
npm install
npm run dev
```
