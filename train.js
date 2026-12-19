// TASK K

function countVowels(text) {
  const harflar = "aeiou";
  let count = 0;

  for (const abc of text.toLowerCase()) {
    if (harflar.includes(abc)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("alexander"));


// TASK E

// function findDoublers(text) {
//   for (let a = 0; a < text.length; a++) {
//     for (let b = a + 1; b < text.length; b++) {
//       if (text[a] === text[b]) {
//         return true;
//       }
//     }
//   }
//   return false;
// }

// console.log(findDoublers("hello"));


// TASK D

// function checkContent(a, b) {
//   if (a.length !== b.length) return false;

//   const let1 = a.split("").sort().join("");
//   const let2 = b.split("").sort().join("");

//   return let1 === let2;
// }

// console.log(checkContent("545545", "445555"));
         

// TASK C
// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   vaqt() {
//     const now = new Date();
//     const soat = String(now.getHours());
//     const daqiqa = String(now.getMinutes());
//     return `${soat}:${daqiqa}`;
//   }

//   qoldiq() {
//     const natija = `Hozir ${this.vaqt()}da ${this.non}ta non, ${this.lagmon}ta lag'mon va ${this.cola}ta cola mavjud!`;
//     console.log(natija);
//     return natija;
//   }

//   sotish(mahsulot, soni) {
//     if (this[mahsulot] === undefined) {
//       console.log(`Bizda ${mahsulot} sotilmaydi!`);
//       return;
//     }
//     if (this[mahsulot] < soni) {
//       console.log(`Kechirasiz, ${mahsulot} yetarli emas! Faqat ${this[mahsulot]}ta bor.`);
//       return;
//     }
//     this[mahsulot] = soni;
//     console.log(`Hozir ${this.vaqt()}da ${soni}ta ${mahsulot} sotildi.`);
//   }

//   qabul(mahsulot, soni) {
//     if (this[mahsulot] === undefined) {
//       console.log(`Bizda ${mahsulot} qabul qilinmaydi!`);
//       return;
//     }
//     this[mahsulot] += soni;
//     console.log(`Hozir ${this.vaqt()}da ${soni}ta ${mahsulot} qabul qilindi.`);
//   }
// }

// const result = new Shop(4, 5, 2);
// result.qoldiq();
// result.sotish("non", 3);
// result.qabul("cola", 4);
// result.qoldiq();

//===========================

// // TASK B
// function countDigits(text) {
//   let x = 0;
//
//   for (let data of text) {
//     if ("0123456789".includes(data)) {
//       x = x + 1;
//     }
//   }
//
//   return x;
// }
//
// console.log(countDigits("ad2a54y79wet0sfgb9"));


// //TASK A

// function  countLetter(letter, words) {
//     let count = 0;
//     for (let i = 0; i < words.length; i++) {
//         if (words[i] === letter) {
//             count++;
//         }
//     }
//     return count;   
// };

// console.log(countLetter("i", "floccinaucinihilipilification")); 
// // =========================


// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling",                           // 0-20
//   "togri boshliq tanlang va koproq hato qiling",    // 20-30
//   "uzingizga ishlashingizni boshlang",              // 30-40
//   "siz kuchli bolgan narsalarni qiling",            // 40-50
//   "yoshlarga investitsiya qiling",                  // 50-60
//   "endi dam oling, foydasi yoq endi",               // 60
// ];

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(list[5]);
//   }, 5000);
// });
//   }
// }

// // then/catch
// console.log("passed here 0");
// maslahatBering(65)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");



// asyn/await
// async function run() {
//   let javob = await maslahatBering(20);
//   console.log(javob);
//   javob = await maslahatBering(70);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();


//===========================
 
// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling",                           // 0-20
//   "togri boshliq tanlang va koproq hato qiling",    // 20-30
//   "uzingizga ishlashingizni boshlang",              // 30-40
//   "siz kuchli bolgan narsalarni qiling",            // 40-50
//   "yoshlarga investitsiya qiling",                  // 50-60
//   "endi dam oling, foydasi yoq endi",               // 60
// ];

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(60, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log("passed here 1");



 