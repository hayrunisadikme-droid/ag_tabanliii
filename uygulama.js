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
