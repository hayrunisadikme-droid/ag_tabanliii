# ag_tabanliii

Haydi Gel İçelim / İçecekler tarif sitesi

Ağ Tabanlı Programlamaya Giriş Dönem Projesi

## Özellikler

- **Dinamik Tarif Listeleme:** `tarifler.html` sayfasında tüm tarifler, `site.html` ana sayfasında ise öne çıkan ilk 3 tarif ortak `kartlariCiz()` fonksiyonu ile dinamik olarak oluşturulur.
- **Kategori Filtreleme:** **Tümü**, **Sıcak Kahveler**, **Soğuk Kahveler** ve **Bitki Çayları** butonları ile sayfa yenilenmeden anlık filtreleme yapılır.
- **Yönetici Paneli (CRUD):** `admin.html` üzerinden yeni tarif ekleme, mevcut tarifleri listeleme, düzenleme ve silme işlemleri yapılır.
- **LocalStorage Desteği:** Tarif verileri tarayıcının yerel depolama alanında (`tariflerim`) saklanır; yapılan değişiklikler sayfa yenilense de korunur.
- **Karanlık / Aydınlık Mod:** Üst menüdeki tema butonu ile tüm sayfalarda tema geçişi yapılabilir.
- **Duyarlı (Responsive) Tasarım:** CSS Grid, Flexbox ve `@media (max-width: 600px)` kuralları ile masaüstü ve mobil ekranlara uyum sağlar.

## Kullanılan Teknolojiler

- HTML5
- CSS3 (Flexbox, Grid, `@media` sorguları)
- JavaScript (DOM manipülasyonu, `localStorage`, JSON)
- 
## Klasör Yapısı

```text
ag_tabanliii/
├── html/
│   ├── site.html          # Ana sayfa (öne çıkan ilk 3 tarif)
│   ├── tarifler.html      # Tüm tarifler ve kategori filtreleme
│   ├── hakkimizda.html    # Hakkımızda sayfası
│   └── admin.html         # Yönetici girişi ve CRUD paneli
├── css/
│   └── stil.css           # Ortak stiller, karanlık mod ve @media kuralları
├── java/
│   └── uygulama.js        # Dinamik listeleme, filtreleme, tema ve localStorage
├── images/                # Site logosu ve içecek görselleri
└── README.md
```
## Nasıl Çalıştırılır?

1. Projeyi bilgisayarınıza indirin.
2. `site.html` dosyasını Visual Studio Code ile açın.
3. `Live Server` eklentisi ile çalıştırın.

## Yönetici Paneli Kullanımı

- Üst menüden **Yönetici** (`admin.html`) sayfasına gidin.
- **Giriş Şifresi:** `haydi123`
- Tarifleri varsayılan 14 tarife sıfırlamak için tarayıcı konsolunda (`F12` → `Console`) `localStorage.removeItem("tariflerim");` komutunu çalıştırıp sayfayı yenileyebilirsiniz.

## Proje Videosu
- [Haftalık Uygulama Videoları](https://drive.google.com/drive/folders/1tGnC1xNBBI61yXVPRjDtHAg2uINfamhV?usp=sharing)
