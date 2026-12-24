<h3>Java script Unary + operator</h3>

JavaScript-এ Unary + (ইউনারি প্লাস) অপারেটর হলো এমন একটি অপারেটর যা মাত্র একটি অপারেন্ড (মান বা ভেরিয়েবল)-
এর আগে বসে এবং সেটিকে Number (সংখ্যা)-এ রূপান্তর করার চেষ্টা করে।

সাধারণ যোগের অপারেটর (a + b)-এর সাথে এর পার্থক্য হলো: যোগে দুটো মান লাগে, আর Unary +-এ মাত্র একটি মান লাগে (+x)।

১. মূল কাজ কী

সংখ্যাকে সংখ্যা হিসেবেই রাখে (চিহ্ন বদলায় না—নেগেটিভ থাকলে নেগেটিভই থাকে)।

স্ট্রিং, বুলিয়ান, null, Date বা অবজেক্টের মতো মানকে Number()-এর মতো করে সংখ্যায় রূপান্তর করে।

রূপান্তর সম্ভব না হলে NaN (Not-a-Number) দেয়।



console.log(+3); // Output: 3 (number)
console.log(+"3"); // Output: 3 (number)
console.log(+true); // Output: 1 (number)
console.log(+false); // Output: 0 (number)
console.log(+"hello"); // Output: NaN (Not a Number)
console.log(+null); // Output: 0
console.log(+undefined); // Output: NaN (Not a Number)

let s1 = "12";

// Using unary plus to convert string to number
let x = +s1;
console.log(x);

// Here we are using typeof operator
console.log(typeof (x))

// "Geeks" cannot be converted to a number
let s2 = +"Abdullah";
console.log(s2);


let str = "50";
let num = +str; // Unary + ব্যবহার করা হলো

console.log(num);        // আউটপুট: 50
console.log(typeof num); // আউটপুট: number


console.log(+true);  // আউটপুট: 1
console.log(+false); // আউটপুট: 0

let x = "10";
let y = "20";

console.log(x + y);   // আউটপুট: "1020" (কারণ এরা স্ট্রিং)
console.log(+x + +y); // আউটপুট: 30 (উভয়কে নাম্বারে রূপান্তর করে যোগ করা হয়েছে)

let name = "Aziz";
console.log(+name); // আউটপুট: NaN



+"" দিলে ফলাফল হয় 0 (সংখ্যা শূন্য)।

ভেতরে ঠিক কী ঘটে:

"" হলো একটি খালি স্ট্রিং (Empty String)—যার ভেতরে কোনো অক্ষর বা সংখ্যা নেই।

সামনে Unary + বসলে JavaScript সেটিকে Number("")-এর মতো করে সংখ্যায় রূপান্তর করার চেষ্টা করে।

JavaScript-এর নিয়ম অনুযায়ী, একটি খালি স্ট্রিং (বা শুধু স্পেস থাকা স্ট্রিং যেমন "   ") সংখ্যায় রূপান্তরিত হলে তার মান হয় 0।

console.log(+"");     // 0
console.log(+"   ");  // 0
console.log(typeof +""); // "number"


খালি স্ট্রিং "" বা শুধু ফাঁকা জায়গা "   "-এর আগে Unary + দিলে সবসময় 0 আসে।




[] হলো একটি খালি অ্যারে (Object)।

Unary + বসলে JavaScript প্রথমে []-কে প্রিমিটিভ মানে বদলায় (toString() কল হয়ে খালি স্ট্রিং "" পাওয়া যায়)।

তারপর সেই "" সংখ্যায় রূপান্তর হয়ে 0 হয় (ঠিক +""-এর মতোই)।

console.log(+[]);         // 0
console.log(typeof +[]);  // "number"
console.log([].toString()); // ""


+[5]	"5"	5
  
+[3, 4]	  "3,4"  	NaN
  
+{}	"[object Object]"	NaN





যে জায়গাগুলোতে সতর্ক থাকতে হয় (Edge Cases)

BigInt দিলে TypeError আসে:

+10n; // TypeError: Cannot convert a BigInt value to a number


Symbol দিলে TypeError আসে:

+Symbol("x"); // TypeError: Cannot convert a Symbol value to a number


অবজেক্টের valueOf() / toString() কল হয়:

const obj = { valueOf() { return "25"; } };
console.log(+obj); // 25



console.log(+"");      // আউটপুট: 0 (খালি স্ট্রিং ০ হয়ে যায়)
console.log(+null);    // আউটপুট: 0
console.log(+undefined); // আউটপুট: NaN
