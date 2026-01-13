// 6.1-mashq
function hisoblash(son1, son2, operator) {
    let natija;
    
    if (operator === "+") {
        natija = son1 + son2;
    } else if (operator === "-") {
        natija = son1 - son2;
    } else if (operator === "*") {
        natija = son1 * son2;
    } else if (operator === "/") {
        // Nolga bo'lishni tekshiring!
        if (son2 === 0) {
            return "Xato: Nolga bo'lish mumkin emas!";
        }
        natija = son1 / son2;
    } else if (operator === "%") {
        natija = son1 % son2;
    } else {
        return "Noto'g'ri operator!";
    }
    
    return natija;
}

// Test
console.log(hisoblash(10, 5, "+"));  // 15
console.log(hisoblash(10, 5, "-"));  // 5
console.log(hisoblash(10, 5, "*"));  // 50
console.log(hisoblash(10, 5, "/"));  // 2
console.log(hisoblash(10, 0, "/"));  // Xato: Nolga bo'lish mumkin emas!

//6.2-mashq
function yoshTekshir(yosh) {
    // Shartlar:
    // yosh < 0 yoki yosh > 120 - "Noto'g'ri yosh"
    // yosh < 13 - "Bola"
    // yosh >= 13 VA yosh < 18 - "O'smir"
    // yosh >= 18 VA yosh < 60 - "Katta"
    // yosh >= 60 - "Keksa"
    
    if (yosh < 0 || yosh > 120) {
        return "Noto'g'ri yosh";
    } else if (yosh < 13) {
        return "Bola";
    } else if (yosh >= 13 && yosh < 18) {
        return "O'smir";
    } else if (yosh >= 18 && yosh < 60) {
        return "Katta";
    } else {
        return "Keksa";
    }
}

// Test
console.log(yoshTekshir(10));   // "Bola"
console.log(yoshTekshir(15));   // "O'smir"
console.log(yoshTekshir(25));   // "Katta"
console.log(yoshTekshir(70));   // "Keksa"
console.log(yoshTekshir(-5));   // "Noto'g'ri yosh"

// 6.3-mashq
function juftToq(son) {
    // % operatoridan foydalaning
    // Agar son 2 ga bo'linganda qoldiq 0 bo'lsa - juft
    
    if (son % 2 === 0) {
        return "Juft";
    } else {
        return "Toq";
    }
}

// Test
console.log(juftToq(4));   // "Juft"
console.log(juftToq(7));   // "Toq"
console.log(juftToq(0));   // "Juft"
console.log(juftToq(-3));  // "Toq"

