// 1. KUNLIK SUV BALANSI LOGIKASI
function hisoblaSuv() {
    const vazn = Number(document.getElementById("suvVazn").value);
    const sportSoat = Number(document.getElementById("suvSport").value);
    const natija = document.getElementById("suvNatija");

    if (!vazn || vazn <= 0) {
        chiqarNatija(natija, "danger", "Vazningizni to'g'ri kiriting!");
        return;
    }

    // Tibbiy formula: Har 1 kg vaznga 35 ml suv + sport o'ynagan har bir soat uchun 500 ml suv
    let umumiySuvMl = (vazn * 35) + (sportSoat * 500);
    let litr = (umumiySuvMl / 1000).toFixed(1); // litrga o'girib yaxlitlaymiz

    chiqarNatija(natija, "healthy", `Sizning bugungi suv normangiz: ${litr} litr. Salomatlik uchun uni qismlarga bo'lib iching! 💧`);
}

// 2. UYQU SIFATI TAHLILI
function tahlilUyqu() {
    const soat = Number(document.getElementById("uyquSoat").value);
    const holat = document.getElementById("uyquHolat").value;
    const natija = document.getElementById("uyquNatija");

    if (!soat || !holat) {
        chiqarNatija(natija, "danger", "Hamma ma'lumotlarni kiriting!");
        return;
    }

    // Bir nechta shartlar zanjiri (Complex logical chain)
    if (soat >= 7 && soat <= 9) {
        if (holat === "tetik") {
            chiqarNatija(natija, "healthy", `Ajoyib! ${soat} soatlik ideal uyqu va a'lo tiklanish. Siz to'liq energiyadasiz! 🔋`);
        } else {
            chiqarNatija(natija, "caution", `Uyqu vaqti yetarli (${soat} soat), lekin charchoq bor. Xonani shamollatishni yoki kechki ovqatni kamaytirishni sinab ko'ring.`);
        }
    } else if (soat < 7) {
        if (holat === "tetik") {
            chiqarNatija(natija, "caution", `Kam uyqu (${soat} soat). Hozir tetik bo'lsangiz ham, kunning ikkinchi yarmida energiya keskin tushib ketishi mumkin ⚠️`);
        } else {
            chiqarNatija(natija, "danger", `Kuchsizlanish! Atigi ${soat} soat uxladingiz. Bugun og'ir ishlarni cheklang va vaqtliroq dam oling.`);
        }
    } else {
        // Uyqu 9 soatdan ko'p bo'lsa
        chiqarNatija(natija, "caution", `Me'yordan ko'p uyqu (${soat} soat). Ko'p uxlash ham tanada og'irlik va lanjlik keltirib chiqaradi.`);
    }
}

// 3. KOFEIN CHEKLOVI TEKSHIRUVI
function tekshirKofein() {
    const kofeInput = document.getElementById("kofeFinjon");
    const natija = document.getElementById("kofeNatija");
    const finjon = Number(kofeInput.value);

    if (kofeInput.value === "" || finjon < 0) {
        chiqarNatija(natija, "danger", "Finjonlar sonini to'g'ri kiriting!");
        return;
    }

    if (finjon === 0) {
        chiqarNatija(natija, "healthy", "Kofeinsiz kun! Yurak va asab tizimingiz bugun mutloq xotirjamlik holatida 🍃");
    } else if (finjon >= 1 && finjon <= 2) {
        chiqarNatija(natija, "healthy", `Xavfsiz doza (${finjon} finjon). Kofein sizga diqqatni jamlashga yordam beradi, ammo kechqurun ichmaslikka harakat qiling ☕️`);
    } else if (finjon === 3) {
        chiqarNatija(natija, "caution", "Chegara! Bugun boshqa kofe yoki energetik ichmang. Doza me'yorning eng yuqori nuqtasida.");
    } else {
        chiqarNatija(natija, "danger", `Diqqat! ${finjon} finjon kofe juda ko'p. Yurak urishi tezlashishi va uyqusizlik xavfi bor. Ko'proq oddiy suv iching! 🛑`);
    }
}

// Global yordamchi funksiya
function chiqarNatija(element, stil, matn) {
    element.style.display = "block";
    element.className = "result " + stil;
    element.innerText = matn;
}
