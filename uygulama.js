const temaDugmesi = document.querySelector("#tema");

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    temaDugmesi.textContent = "Aydınlık";
  } else {
    temaDugmesi.textContent = "Karanlık";
  }
});

const tarifEkleDugmesi = document.querySelector("#tarifEkle");
const tarifGorselInput = document.querySelector("#tarifGorsel");
const tarifAdiInput = document.querySelector("#tarifAdi");
const malzemelerInput = document.querySelector("#malzemeler");
const yapilisiInput = document.querySelector("#yapilisi");
const formMesaj = document.querySelector("#formMesaj");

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

const filtreTumu = document.querySelector("#filtreTumu");
const filtreBitki = document.querySelector("#filtreBitki");
const filtreSicak = document.querySelector("#filtreSicak");
const filtreSoguk = document.querySelector("#filtreSoguk");
const tumKartlar = document.querySelectorAll(".tarif-karti");

if (filtreTumu !== null) {
  function filtrele(secilenKategori, aktifButon) {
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
