# OsmanX — yayınlanmaya hazır web sitesi

OsmanX belgesel kanalı: https://www.youtube.com/@Osmn.X

Bu proje Next.js 15 ile hazırlanmıştır. YouTube Data API v3 üzerinden kanalın yüklemeler listesini alır; ana sayfada video arşivini ve video detay sayfalarını otomatik oluşturur. API yanıtları 15 dakika önbelleğe alınır. API anahtarı yalnızca sunucuda tutulur.

## Gerekenler
- Node.js 20.9 veya üstü
- Google Cloud Console'dan YouTube Data API v3 etkinleştirilmiş API anahtarı
- GitHub hesabı ve Vercel hesabı (başlangıç için ücretsiz plan yeterlidir)
- İsteğe bağlı özel alan adı (ör. osmanx.com)

## 1. YouTube API anahtarını oluştur
1. https://console.cloud.google.com/ adresini aç.
2. Yeni bir proje oluştur.
3. APIs & Services → Library bölümünden **YouTube Data API v3** hizmetini etkinleştir.
4. APIs & Services → Credentials → Create Credentials → API key ile anahtar oluştur.
5. Mümkünse anahtarı YouTube Data API v3 ile sınırlandır. Anahtarı kimseyle paylaşma ve herkese açık GitHub koduna koyma.

## 2. Vercel'de yayınla
1. Bu ZIP dosyasını bilgisayarında çıkar.
2. Proje klasörünü GitHub'da yeni bir depoya yükle.
3. https://vercel.com/ adresine GitHub ile giriş yap.
4. Add New → Project diyerek bu depoyu içe aktar ve Deploy'a bas.
5. Deploy öncesinde veya sonrasında Project Settings → Environment Variables bölümüne aşağıdakileri ekle:

| Değişken | Değer |
|---|---|
| `YOUTUBE_API_KEY` | Google Cloud'dan oluşturduğun API anahtarı |
| `YOUTUBE_CHANNEL_HANDLE` | `Osmn.X` |
| `NEXT_PUBLIC_YOUTUBE_URL` | `https://www.youtube.com/@Osmn.X` |
| `NEXT_PUBLIC_CHANNEL_NAME` | `OsmanX` |
| `NEXT_PUBLIC_SITE_URL` | Vercel'in verdiği gerçek proje adresi |

`YOUTUBE_CHANNEL_ID` isteğe bağlıdır. Handle ile otomatik kanal araması yapılır; gerçek UC... kimliğini biliyorsan girebilirsin.

6. Değişkenleri kaydettikten sonra Vercel'de **Redeploy** yap.
7. `https://SENIN-VERCEL-ADRESIN/api/health` sayfasında `youtubeConfigured: true` görünmeli. Ana sayfada videoları kontrol et.

## 3. Özel alan adı bağlama (isteğe bağlı)
Vercel → Project → Settings → Domains bölümünden satın aldığın alan adını ekle. Vercel'in gösterdiği DNS kayıtlarını alan adı sağlayıcına gir. Ardından `NEXT_PUBLIC_SITE_URL` değerini `https://alanadin.com` olarak güncelle ve yeniden deploy et. Alan adı satın alınmış varsayılmamıştır.

## 4. Google'da görünürlük
Yayınlandıktan sonra Google Search Console'a sitenin gerçek alan adını ekle ve `https://alanadin.com/sitemap.xml` adresini Site Haritaları bölümünden gönder. Sitemap ve robots.txt projede hazırdır. Google'da görünme ve sıralama garanti edilemez; taranma ve indekslenme zaman alabilir.

## Bilinen sınırlar
- Bu sürüm videoları YouTube'dan canlı olarak listeler; ayrı bir kalıcı veritabanı veya yönetim paneli içermez.
- Kanalın herkese açık videoları görünür. YouTube'dan kaldırılan veya gizliye alınan videolar listeden çıkabilir.
- Yayınlama işlemi, kullanıcının kendi GitHub/Vercel hesaplarında onay vermesini ve API anahtarını eklemesini gerektirir. Bu proje dosyaları tek başına internette yayın yapmaz.
