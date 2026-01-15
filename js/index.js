//1-Mashq
// Faqat raqamlardan iborat so‘zlarni ajratib olish
// Input: "abc 123 test 4567 js"

// Output: ["123", "4567"]
// const input = "abc 123 test 4567 js";
// const output = input.split(' ').filter(word => /^\d+$/.test(word));
// console.log(output);

//2-Mashq
// So‘zlarni teskari tartibda yozish
// Input: "hello world javascript"

// Output: "olleh dlrow tpircsavaj"

// const input2 = "hello world javascript";
// const output2 = input2
//   .split(' ')
//   .map(word => Array.from(word).reverse().join(''))
//   .join(' ');
// console.log(output2);

//3-Mashq
// Har bir so‘zning birinchi harfini katta qilish
// Input: "salom do'stim qandaysan"

// Output: "Salom Do'stim Qandaysan"

// Har bir so'zning birinchi harfini katta qilish
// const input = "salom do'stim qandaysan";
//   const output = capitalizeWords(input);
// function capitalizeWords(str) {
//     return str
//       .split(' ')
//       .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//       .join(' ');
//   }  
//   console.log(output); 

// 4-Mashq

// Har bir so‘zdagi unli harflar sonini topish
// Input: "hello world javascript"
// Output:
// [
//   { word: "hello", vowels: 2 },
//   { word: "world", vowels: 1 },
//   { word: "javascript", vowels: 3 }
// ]

// Har bir so'zdagi unli harflar sonini topish

// const input = "hello world javascript";
// const output = countVowels(input);
// function countVowels(str) {
//     const vowels = 'aeiouAEIOU'; 
    
//     return str
//       .split(' ')
//       .map(word => {
//         const vowelCount = word
//           .split('')
//           .filter(char => vowels.includes(char))
//           .length;
        
//         return {
//           word: word,
//           vowels: vowelCount
//         };
//       });
//   }
//   console.log(output);