// Galeride resme tıklayınca (ya da Enter'a basınca) büyük pencerede açılsın
var resimler = document.querySelectorAll(".galeri img");
var buyuk = document.getElementById("buyuk-resim");

for (var i = 0; i < resimler.length; i++) {
  resimler[i].addEventListener("click", function () {
    buyuk.src = this.src; // tıklanan resmin adresini büyük resme ver
    buyuk.alt = this.alt; // alt metni de aynı olsun
  });
  resimler[i].addEventListener("keydown", function (e) {
    if (e.key === "Enter") { this.click(); } // klavye ile de açılabilsin
  });
}

// Randevu formu
var tarih = document.getElementById("tarih");
var form = document.getElementById("randevu-form");

if (tarih) {
  // Geçmiş tarih seçilemesin
  var bugun = new Date();
  var yil = bugun.getFullYear();
  var ay = String(bugun.getMonth() + 1).padStart(2, "0");
  var gun = String(bugun.getDate()).padStart(2, "0");
  tarih.min = yil + "-" + ay + "-" + gun;
}

if (form) {
  // Doğrulama geçtiyse teşekkür sayfasına git
  // (GitHub Pages statik olduğu için POST 405 hatası verir, bu yüzden yönlendiriyoruz)
  form.addEventListener("submit", function (event) {
    if (!form.checkValidity()) {
      return; // HTML5 doğrulaması geçilmediyse tarayıcı uyarısı çalışır
    }
    event.preventDefault();
    window.location.href = "tesekkurler.html";
  });
}
