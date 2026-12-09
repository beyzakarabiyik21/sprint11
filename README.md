# Kampüs Etkinlikleri

Fakültedeki seminer, atölye, söyleşi ve yarışmaları listeleyen, aranabilen ve yönetilebilen full-stack uygulama. Frontend (React + TypeScript + Vite) kendi REST API'si (Node + Express + MongoDB) ile konuşur.

Beyza Karabiyik · 2416501003

## Özellikler

- **Veri API'den**: liste, detay ve yaklaşan etkinlikler backend'den Axios ile gelir; sahte veri yoktur
- **Üç durum**: her sayfada "Yükleniyor…", hata mesajı (`role="alert"`) ve "Henüz etkinlik yok." / "Kayıt bulunamadı."
- **Kayıt ve giriş**: JWT token `localStorage`'da saklanır, sayfa yenilenince `GET /auth/me` ile oturum geri yüklenir
- **Menü oturuma göre değişir**: giriş yapılınca kullanıcının adı ve Çıkış düğmesi görünür
- **Korumalı sayfalar**: yönetim, ekleme ve düzenleme giriş ister; giriş yapmayan giriş sayfasına gider
- **Ekle / güncelle / sil**: önce API, sonra state; liste sayfa yenilenmeden güncellenir, çift tıklama tek kayıt oluşturur
- **Sahiplik**: Düzenle ve Sil düğmeleri yalnızca etkinliğin sahibine görünür; asıl kontrol backend'dedir (403)
- **Arama ve kategori**: `GET /events?search=…&category=…` olarak backend'e gider, süzmeyi backend yapar
- **CORS**: backend yalnızca `CORS_ORIGIN` adresine izin verir

## Sayfalar

| Route | Sayfa | Giriş gerekir mi? |
| --- | --- | --- |
| `/` | Ana sayfa (`/events/upcoming`) | Hayır |
| `/etkinlikler` | Tüm etkinlikler, arama ve kategori | Hayır |
| `/etkinlikler/:id` | Etkinlik detayı (`/events/:id`) | Hayır |
| `/yonetim` | Etkinlik yönetimi (tablo, düzenle, sil) | Evet |
| `/yonetim/ekle` | Etkinlik ekle | Evet |
| `/yonetim/duzenle/:id` | Etkinlik güncelle (yalnızca sahibi) | Evet |
| `/giris` | Giriş yap | Hayır |
| `/kayit` | Kayıt ol | Hayır |
| `/sifremi-unuttum` | Şifremi unuttum | Hayır |
| `*` | 404 sayfası | Hayır |

## Klasör yapısı

```
src/
  api/         client, event-service, auth-service
  components/
    auth/      ProtectedRoute
    events/    EventCard, EventList, EventFilter, EventDetail
    forms/     EventForm, FormField
    layout/    Header, Navigation, Footer, Layout
  context/     AuthContext, EventsContext, useAuth, useEvents
  hooks/       useEventById
  pages/       10 sayfa bileşeni
  types/       campus-event, user
  utils/       format-date, validate
```

Bütün istekler `api/client.ts` içindeki tek Axios istemcisinden geçer. Token her isteğe burada eklenir; sayfalar Axios'u doğrudan çağırmaz, servis fonksiyonlarını kullanır.

## Çalıştırma

Proje iki bölümden oluşur. İkisini aynı anda çalıştırmak için iki ayrı terminal açın; biri kapalıysa uygulama veri alamaz.

### Backend (Node + Express + MongoDB)

```bash
cd backend
npm install
cp .env.example .env
```

`.env` dosyasındaki değerleri kendi bilgilerinizle değiştirin: `MONGODB_URI` için MongoDB Atlas bağlantı adresinizi, `JWT_SECRET` için uzun ve rastgele bir değeri yazın. `CORS_ORIGIN` frontend'in adresidir ve `http://localhost:5173` olarak kalabilir. Bu dosya GitHub'a gönderilmez.

```bash
npm run seed
npm run dev
```

`npm run seed` örnek etkinlikleri yükler; çalıştırmadan önce veritabanındaki kullanıcıları ve etkinlikleri temizlediğini unutmayın. Sunucu açılınca terminalde `API: http://localhost:3000` yazısı görünür.

### Frontend (React + TypeScript + Vite)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

`.env` içinde API adresi (`VITE_API_BASE_URL`) yazılıdır; backend'i başka bir adreste çalıştırıyorsanız yalnızca bu satırı değiştirin. `.env` değiştikten sonra Vite'ı yeniden başlatmak gerekir.

Terminalde yazan adresi (`http://localhost:5173`) tarayıcıda açın. Aynı uygulamayı `127.0.0.1` ya da farklı bir port üzerinden açarsanız backend isteğe izin vermez (CORS). Yayına almak için `npm run build` komutu `dist` klasörünü oluşturur.

## Ortam değişkenleri

| Dosya | Değişken | Açıklama |
| --- | --- | --- |
| `frontend/.env` | `VITE_API_BASE_URL` | API adresi (`http://localhost:3000`) |
| `backend/.env` | `PORT` | Sunucu portu (`3000`) |
| `backend/.env` | `MONGODB_URI` | MongoDB bağlantı adresi |
| `backend/.env` | `JWT_SECRET` | Token imzalama anahtarı |
| `backend/.env` | `JWT_EXPIRES_IN` | Token süresi (ör. `1h`) |
| `backend/.env` | `CORS_ORIGIN` | İzin verilen frontend adresi (`http://localhost:5173`, sonunda `/` yok) |

`.env` dosyaları GitHub'a gönderilmez; repoda yalnızca `.env.example` dosyaları vardır.

Endpoint'ler ve Postman koleksiyonu için [backend/README.md](backend/README.md) dosyasına bakın.

`frontend/vercel.json`, sayfa yenilendiğinde route'ların Vercel'de 404 vermemesi için tüm istekleri `index.html`'e yönlendirir.
