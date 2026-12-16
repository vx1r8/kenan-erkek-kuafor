// 1) Galeri: tıklanan görseli modal pencerede büyüt
var resimler = document.querySelectorAll(".galeri img"); // galerideki tüm görseller
var buyuk = document.getElementById("buyuk-resim");      // modaldaki büyük görsel

resimler.forEach(function (resim) {
  resim.addEventListener("click", function () {
    buyuk.src = resim.src; // tıklanan görselin adresini büyük görsele ver
    buyuk.alt = resim.alt;
  });
});

// 2) Randevu formu: geçmiş bir tarih seçilmesin
var tarih = document.getElementById("tarih");
if (tarih) { // bu eleman sadece iletişim sayfasında var
  var bugun = new Date().toISOString().split("T")[0]; // "2026-12-16" biçiminde bugün
  tarih.min = bugun;
}
