// Galeride resme tıklayınca büyük pencerede açılsın
var resimler = document.querySelectorAll(".galeri img");
var buyuk = document.getElementById("buyuk-resim");

for (var i = 0; i < resimler.length; i++) {
  resimler[i].onclick = function () {
    buyuk.src = this.src; // tıklanan resmin adresini büyük resme ver
  };
}

// Randevu formunda geçmiş tarih seçilemesin
var tarih = document.getElementById("tarih");
if (tarih) {
  var bugun = new Date();
  var yil = bugun.getFullYear();
  var ay = bugun.getMonth() + 1;
  var gun = bugun.getDate();
  if (ay < 10) { ay = "0" + ay; }
  if (gun < 10) { gun = "0" + gun; }
  tarih.min = yil + "-" + ay + "-" + gun; // örnek: 2026-12-17
}
