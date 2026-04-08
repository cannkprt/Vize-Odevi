const projeListesi = [
    {
        baslik: "İlk Projem",
        resim: "İlkProjem.png",
        aciklama: "HTML kullanarak hazırladığım basit bir giriş sayfası sistemi arayüzü.",
        kategori: "web"
    },
    {
        baslik: "Logo Tasarımım",
        resim: "Logo Tasarımım.png",
        aciklama: "Adobe IIIustrator kullanark yaptığım Logo ve Kartvizit tasarımı projem.",
        kategori: "tasarim"
    },
    {
        baslik: "Kişisel Portfolyo",
        resim: "Portfolyo.png",
        aciklama: "İçinde projelerimin bulunduğu portfolyo sitesi.",
        kategori: "web"
    },
    {
        baslik: "Proje Galerisi",
        resim: "Proje.png",
        aciklama: "HTML, js ve css kullanarak yaptığım proje galerim",
        kategori: "web"
    },
    {
        baslik: "Antet Tasarımım",
        resim: "Antet.png",
        aciklama: "Kendi logomun bulunduğu basit antet tasarımım.",
        kategori: "tasarim"
    }
];

const projeAlani = document.getElementById("projeAlani");

function projeleriEkranaBas(projeler) {
    projeAlani.innerHTML = ""; 
    projeler.forEach(function(proje) {
        const kart = document.createElement("div");
        kart.className = "proje-karti";
        kart.innerHTML = `
            <img src="${proje.resim}" alt="${proje.baslik}">
            <h3>${proje.baslik}</h3>
            <p>${proje.aciklama}</p>
            <span class="proje-kategori">${proje.kategori.toUpperCase()}</span>
        `;
        projeAlani.appendChild(kart);
    });
}

function projeleriFiltrele(secilenKategori) {
    if (secilenKategori === "hepsi") {
        projeleriEkranaBas(projeListesi);
    } else {
        const filtrelenmisProjeler = projeListesi.filter(function(proje) {
            return proje.kategori === secilenKategori;
        });
        projeleriEkranaBas(filtrelenmisProjeler);
    }
}

const temaButonu = document.getElementById("temaButonu");
temaButonu.addEventListener("click", function() {
    document.body.classList.toggle("karanlik-mod");
    if (document.body.classList.contains("karanlik-mod")) {
        temaButonu.textContent = "Aydınlık Mod";
    } else {
        temaButonu.textContent = "Karanlık Mod";
    }
});

const yaziMetni = "Web Geliştirici & Tasarımcı";