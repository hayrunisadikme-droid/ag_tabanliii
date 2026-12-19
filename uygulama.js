const temaDugmesi = document.querySelector("#tema");

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    temaDugmesi.textContent = "Aydınlık";
  } else {
    temaDugmesi.textContent = "Karanlık";
  }
});

const varsayilanTarifler = [
  {
    id: 1,
    ad: "Türk Kahvesi",
    gorsel: "../images/turk_kahvesi.jpg",
    kategori: "sicak",
    sicaklik: "Sıcak",
    malzemeler:
      "1 fincan su\n1 tatlı kaşığı Türk kahvesi\n1 tatlı kaşığı şeker (isteğe bağlı)",
    yapilisi:
      "Su ve kahveyi cezveye ekleyin.\nŞekeri ekleyin ve karıştırın.\nKısık ateşte kaynamaya bırakın.\nKöpük oluşunca fincana dökün.",
  },
  {
    id: 2,
    ad: "Caffè Latte",
    gorsel: "../images/caffe_latte.jpg",
    kategori: "sicak",
    sicaklik: "Sıcak",
    malzemeler:
      "30 ml espresso\n150-200 ml sıcak süt\n1 tatlı kaşığı şeker (isteğe bağlı)",
    yapilisi:
      "Espresso kahvesini fincana dökün.\nSıcak sütü ekleyin ve karıştırın.\nŞekeri ekleyin ve karıştırın.\nÜzerine kremalı süt dökün.",
  },
  {
    id: 3,
    ad: "Cappuccino",
    gorsel: "../images/cappuccino.jpg",
    kategori: "sicak",
    sicaklik: "Sıcak",
    malzemeler:
      "1 shot espresso (30 ml)\n100 ml sıcak süt\n100 ml yoğun süt köpüğü\nSüsleme için kakao tozu",
    yapilisi:
      "Espresso kahvesini fincana dökün.\nSıcak sütü ekleyin ve karıştırın.\nÜzerini yoğun süt köpüğüyle kaplayıp kakao serpin.",
  },
  {
    id: 4,
    ad: "Mocha",
    gorsel: "../images/mocha.jpg",
    kategori: "sicak",
    sicaklik: "Sıcak",
    malzemeler:
      "30 ml espresso\n150 ml sıcak süt\n1 yemek kaşığı çikolata sosu\nKrem şanti (isteğe bağlı)",
    yapilisi:
      "Bardağın tabanına çikolata sosunu dökün.\nÜzerine sıcak espressoyu ekleyip çikolata eriyene kadar karıştırın.\nSıcak sütü ekleyin ve karıştırın.\nÜzerini krem şanti ve çikolata sosu ile süsleyin.",
  },
  {
    id: 5,
    ad: "Filtre Kahve",
    gorsel: "../images/filtre_kahve.jpg",
    kategori: "sicak",
    sicaklik: "Sıcak",
    malzemeler: "15 gram öğütülmüş kahve\n250 ml sıcak su",
    yapilisi:
      "French Press içerisine öğütülmüş kahveyi koyun.\nSıcak suyu ekleyip karıştırın.\nKapağını kapatıp 4 dakika demlendikten sonra pistonu yavaşça aşağı itin.",
  },
  {
    id: 6,
    ad: "Caramel Macchiato",
    gorsel: "../images/caramel_macchiato.jpg",
    kategori: "soguk",
    sicaklik: "Soğuk",
    malzemeler:
      "1 bardak süt\n1 tatlı kaşığı karamel sosu\n1 tatlı kaşığı şeker\n30 ml espresso kahve\nBuz",
    yapilisi:
      "Sütü ısıtın ve köpürtün.\nBir bardağa karamel sosu ve şekeri ekleyin.\nÜzerine sıcak sütü ve espresso kahveyi ekleyin.\nBuz ekleyin ve karıştırın.",
  },
  {
    id: 7,
    ad: "Iced Latte",
    gorsel: "../images/iced_latte.png",
    kategori: "soguk",
    sicaklik: "Soğuk",
    malzemeler: "1-2 shot soğutulmuş espresso\n150 ml soğuk süt\nBuz küpü",
    yapilisi:
      "Şeffaf bardağı buz küpleriyle doldurun.\nÜzerine soğuk sütü dökün.\nEn üste yavaşça espressoyu ekleyin.",
  },
  {
    id: 8,
    ad: "Iced Americano",
    gorsel: "../images/iced_americano.jpg",
    kategori: "soguk",
    sicaklik: "Soğuk",
    malzemeler: "60 ml espresso\n150 ml soğuk su\nBuz küpü",
    yapilisi:
      "Bardağı ağzına kadar buzla doldurun.\nÜzerine soğuk suyu dökün.\nTaze demlenmiş espressoyu yavaşça dökün ve karıştırın.",
  },
  {
    id: 9,
    ad: "Affogato",
    gorsel: "../images/affogato.jpg",
    kategori: "soguk",
    sicaklik: "Soğuk",
    malzemeler: "1 top vanilyalı dondurma\n1 shot sıcak espresso",
    yapilisi:
      "1 top vanilyalı dondurmayı bir bardağa koyun.\nÜzerine sıcak espressoyu dökün.\nDondurma hafifçe erirken servis edin.",
  },
  {
    id: 10,
    ad: "Frappe",
    gorsel: "../images/frappe.png",
    kategori: "soguk",
    sicaklik: "Soğuk",
    malzemeler:
      "2 tatlı kaşığı granül kahve\n2 tatlı kaşığı şeker\n30 ml soğuk su\n100 ml soğuk süt\nBuz küpü",
    yapilisi:
      "Granül kahve, şeker ve soğuk suyu karıştırın.\nYoğun bir köpük oluşana kadar çırpın.\nBardağa buzları koyup hazırladığınız köpüğü dökün.\nÜzerine soğuk sütü dökün.",
  },
  {
    id: 11,
    ad: "Yeşil Çay",
    gorsel: "../images/yesil_cay.jpg",
    kategori: "bitki-cayi",
    sicaklik: "Sıcak",
    malzemeler:
      "1 tatlı kaşığı kurutulmuş yeşil çay yaprağı\n250 ml sıcak su\n1 dilim limon",
    yapilisi:
      "Suyu kaynatın ve dinlendirin.\nYeşil çay yapraklarını suya ekleyin ve 3 dakika demlendirin.\nSüzerek bardağa dökün ve limon dilimiyle servis edin.",
  },
  {
    id: 12,
    ad: "Ihlamur",
    gorsel: "../images/ihlamur.jpg",
    kategori: "bitki-cayi",
    sicaklik: "Sıcak",
    malzemeler:
      "1 tutam ıhlamur\n300 ml kaynar su\n1 tatlı kaşığı bal\n1 dilim limon",
    yapilisi:
      "Ihlamur yapraklarını demliğe yerleştirip kaynar suyu ilave edin.\n5-10 dakika demlenmesini bekleyin.\nFincana süzüp bal ve limon ekleyerek karıştırın.",
  },
  {
    id: 13,
    ad: "Nane Limon Çayı",
    gorsel: "../images/nane_limon.jpg",
    kategori: "bitki-cayi",
    sicaklik: "Sıcak",
    malzemeler: "1 yemek kaşığı kuru nane\nDilimlenmiş yarım limon\n300 ml su",
    yapilisi:
      "Cezveye kuru naneyi ve dilimlenmiş limonları koyun.\nÜzerine suyu ekleyip orta ateşte kaynamaya bırakın.\nKaynamaya başladıktan sonra ateşi kısıp 2 dakika daha pişirin.\nFincana süzerek servis edin.",
  },
  {
    id: 14,
    ad: "Iced Hibiskus",
    gorsel: "../images/hibiskus.jpg",
    kategori: "bitki-cayi",
    sicaklik: "Soğuk",
    malzemeler:
      "2 yemek kaşığı kurutulmuş hibiskus (nar çiçeği)\n300 ml sıcak su\n1 tatlı kaşığı bal veya şurup\nBuz",
    yapilisi:
      "Hibiskusu sıcak suda 10 dakika boyunca demlendirin.\nÇayı süzün, balı ekleyip karıştırın ve oda sıcaklığında soğutun.\nBardağa buz ekleyip üzerine hibiskus çayını dökün ve servis edin.",
  },
];

let tarifler;
const kayitliVeri = localStorage.getItem("tariflerim");
if (kayitliVeri !== null) {
  tarifler = JSON.parse(kayitliVeri);
} else {
  tarifler = varsayilanTarifler;
  localStorage.setItem("tariflerim", JSON.stringify(tarifler));
}

function tarifleriKaydet() {
  localStorage.setItem("tariflerim", JSON.stringify(tarifler));
}

let duzenlenenId = null;

const tarifEkleDugmesi = document.querySelector("#tarifEkle");
const tarifGorselInput = document.querySelector("#tarifGorsel");
const tarifAdiInput = document.querySelector("#tarifAdi");
const tarifKategoriInput = document.querySelector("#tarifKategori");
const tarifSicaklikInput = document.querySelector("#tarifSicaklik");
const malzemelerInput = document.querySelector("#malzemeler");
const yapilisiInput = document.querySelector("#yapilisi");
const formMesaj = document.querySelector("#formMesaj");

const tabloGovdesi = document.querySelector("#tarifTabloGovdesi");
if (tabloGovdesi !== null) {
  function tabloyuCiz() {
    tabloGovdesi.innerHTML = "";
    for (let i = 0; i < tarifler.length; i++) {
      let kategoriMetni = "";
      if (tarifler[i].kategori === "sicak") {
        kategoriMetni = "Sıcak Kahve";
      } else if (tarifler[i].kategori === "soguk") {
        kategoriMetni = "Soğuk Kahve";
      } else if (tarifler[i].kategori === "bitki-cayi") {
        kategoriMetni = "Bitki Çayı";
      }
      tabloGovdesi.innerHTML += `
        <tr>
          <td>
            <img
              src="${tarifler[i].gorsel}"
              alt="${tarifler[i].ad}"
              width="50"
            ></img>
          </td>
          <td>${tarifler[i].ad}</td>
          <td>${kategoriMetni}</td>
          <td>
            <button class="btn-duzenle" type="button"
            data-id="${tarifler[i].id}">
              Düzenle
            </button>
            <button class="btn-sil" type="button" data-id="${tarifler[i].id}">
              Sil
            </button>
          </td>
        </tr>
      `;
    }
    const silDugmeleri = document.querySelectorAll(".btn-sil");
    for (let i = 0; i < silDugmeleri.length; i++) {
      silDugmeleri[i].addEventListener("click", function () {
        const id = Number(this.getAttribute("data-id"));
        tarifSil(id);
      });
    }
    const duzenleDugmeleri = document.querySelectorAll(".btn-duzenle");
    for (let i = 0; i < duzenleDugmeleri.length; i++) {
      duzenleDugmeleri[i].addEventListener("click", function () {
        tarifDuzenlemeyeAl(Number(this.getAttribute("data-id")));
      });
    }
  }
  function tarifSil(silinecekId) {
    let yeniListe = [];
    for (let i = 0; i < tarifler.length; i++) {
      if (tarifler[i].id !== silinecekId) {
        yeniListe.push(tarifler[i]);
      }
    }
    tarifler = yeniListe;
    tarifleriKaydet();
    tabloyuCiz();
  }
  function tarifDuzenlemeyeAl(id) {
    for (let i = 0; i < tarifler.length; i++) {
      if (tarifler[i].id === id) {
        tarifGorselInput.value = tarifler[i].gorsel;
        tarifAdiInput.value = tarifler[i].ad;
        tarifKategoriInput.value = tarifler[i].kategori;
        tarifSicaklikInput.value = tarifler[i].sicaklik;
        malzemelerInput.value = tarifler[i].malzemeler;
        yapilisiInput.value = tarifler[i].yapilisi;
        duzenlenenId = id;
        tarifEkleDugmesi.textContent = "Tarifi Güncelle";
        window.scrollTo(0, 0);
      }
    }
  }
  tabloyuCiz();
}

if (tarifEkleDugmesi !== null) {
  tarifEkleDugmesi.addEventListener("click", function () {
    tarifGorselInput.classList.remove("hata");
    tarifAdiInput.classList.remove("hata");
    malzemelerInput.classList.remove("hata");
    yapilisiInput.classList.remove("hata");

    if (
      tarifGorselInput.value === "" ||
      tarifAdiInput.value === "" ||
      malzemelerInput.value === "" ||
      yapilisiInput.value === ""
    ) {
      alert("Lütfen tüm alanları doldurun!");
      if (tarifGorselInput.value === "") {
        tarifGorselInput.classList.add("hata");
      }
      if (tarifAdiInput.value === "") {
        tarifAdiInput.classList.add("hata");
      }
      if (malzemelerInput.value === "") {
        malzemelerInput.classList.add("hata");
      }
      if (yapilisiInput.value === "") {
        yapilisiInput.classList.add("hata");
      }

      formMesaj.textContent = "Eksik alanları doldurmanız gerekiyor.";
      formMesaj.classList.remove("gizli");
      formMesaj.classList.remove("bilgi-mesaj");
      formMesaj.classList.add("hata-mesaj");
    } else {
      if (duzenlenenId === null) {
        const yeniTarif = {
          id: Date.now(),
          ad: tarifAdiInput.value,
          gorsel: tarifGorselInput.value,
          kategori: tarifKategoriInput.value,
          sicaklik: tarifSicaklikInput.value,
          malzemeler: malzemelerInput.value,
          yapilisi: yapilisiInput.value,
        };
        tarifler.push(yeniTarif);
      } else {
        for (let i = 0; i < tarifler.length; i++) {
          if (tarifler[i].id === duzenlenenId) {
            tarifler[i].ad = tarifAdiInput.value;
            tarifler[i].gorsel = tarifGorselInput.value;
            tarifler[i].kategori = tarifKategoriInput.value;
            tarifler[i].sicaklik = tarifSicaklikInput.value;
            tarifler[i].malzemeler = malzemelerInput.value;
            tarifler[i].yapilisi = yapilisiInput.value;
          }
        }
        duzenlenenId = null;
        tarifEkleDugmesi.textContent = "Tarif Ekle";
      }
      tarifleriKaydet();
      tabloyuCiz();

      formMesaj.textContent = "Tarif bilgileri doğrulandı!";
      formMesaj.classList.remove("gizli");
      formMesaj.classList.remove("hata-mesaj");
      formMesaj.classList.add("bilgi-mesaj");
      tarifGorselInput.value = "";
      tarifAdiInput.value = "";
      malzemelerInput.value = "";
      yapilisiInput.value = "";
    }
  });
}

const tarifListesiAlani = document.querySelector("#tarif_listesi");
function kartlariCiz(hedefAlan, gosterilecekSayi) {
  hedefAlan.innerHTML = "";
  for (let i = 0; i < gosterilecekSayi; i++) {
    let sicaklikSinifi = "";
    if (tarifler[i].sicaklik === "Sıcak") {
      sicaklikSinifi = "sicak";
    } else {
      sicaklikSinifi = "soguk";
    }
    let malzemelerHtml = "";
    const malzemeSatirlari = tarifler[i].malzemeler.split("\n");
    for (let j = 0; j < malzemeSatirlari.length; j++) {
      if (malzemeSatirlari[j].trim() !== "") {
        malzemelerHtml += `<li>${malzemeSatirlari[j]}</li>`;
      }
    }
    let yapilisiHtml = "";
    const yapilisSatirlari = tarifler[i].yapilisi.split("\n");
    for (let k = 0; k < yapilisSatirlari.length; k++) {
      if (yapilisSatirlari[k].trim() !== "") {
        yapilisiHtml += `<li>${yapilisSatirlari[k]}</li>`;
      }
    }
    hedefAlan.innerHTML += `<article class="tarif-karti ${tarifler[i].kategori}">
      <img src="${tarifler[i].gorsel}" alt="${tarifler[i].ad}"/>
      <h3>${tarifler[i].ad}</h3>
      <span class="${sicaklikSinifi}">${tarifler[i].sicaklik}</span>
      <h4>Malzemeler</h4>
      <ul>${malzemelerHtml}</ul>
      <h4>Yapılışı</h4>
      <ol>${yapilisiHtml}</ol>
      </article>`;
  }
}
if (tarifListesiAlani !== null) {
  kartlariCiz(tarifListesiAlani, tarifler.length);
}

const oneCikanlarAlani = document.querySelector("#one_cikanlar");
if (oneCikanlarAlani !== null) {
  kartlariCiz(oneCikanlarAlani, Math.min(3, tarifler.length));
}

const filtreTumu = document.querySelector("#filtreTumu");
const filtreBitki = document.querySelector("#filtreBitki");
const filtreSicak = document.querySelector("#filtreSicak");
const filtreSoguk = document.querySelector("#filtreSoguk");

if (filtreTumu !== null) {
  function filtrele(secilenKategori, aktifButon) {
    const tumKartlar = document.querySelectorAll(".tarif-karti");

    filtreTumu.classList.remove("aktif-filtre");
    filtreBitki.classList.remove("aktif-filtre");
    filtreSicak.classList.remove("aktif-filtre");
    filtreSoguk.classList.remove("aktif-filtre");
    aktifButon.classList.add("aktif-filtre");

    for (let i = 0; i < tumKartlar.length; i++) {
      if (
        secilenKategori === "tumu" ||
        tumKartlar[i].classList.contains(secilenKategori)
      ) {
        tumKartlar[i].classList.remove("gizli");
      } else {
        tumKartlar[i].classList.add("gizli");
      }
    }
  }
  filtreTumu.addEventListener("click", function () {
    filtrele("tumu", filtreTumu);
  });
  filtreBitki.addEventListener("click", function () {
    filtrele("bitki-cayi", filtreBitki);
  });
  filtreSicak.addEventListener("click", function () {
    filtrele("sicak", filtreSicak);
  });
  filtreSoguk.addEventListener("click", function () {
    filtrele("soguk", filtreSoguk);
  });
}

const girisDugmesi = document.querySelector("#girisDugmesi");
const yoneticiSifre = document.querySelector("#yoneticiSifre");
const girisAlani = document.querySelector("#girisAlani");
const adminPaneli = document.querySelector("#admin-paneli");
const girisMesaj = document.querySelector("#girisMesaj");

if (girisDugmesi !== null) {
  girisDugmesi.addEventListener("click", function () {
    if (yoneticiSifre.value === "haydi123") {
      girisAlani.classList.add("gizli");
      adminPaneli.classList.remove("gizli");
    } else {
      girisMesaj.textContent = "Hatalı şifre! Tekrar deneyin.";
      girisMesaj.classList.remove("gizli");
      girisMesaj.classList.add("hata-mesaj");
    }
  });
}
