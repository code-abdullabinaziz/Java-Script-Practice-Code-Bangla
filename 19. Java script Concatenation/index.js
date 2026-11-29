Javascript Concatenation

JavaScript-এ String Concatenation (স্ট্রিং কনক্যাটেনেশন) হলো একাধিক স্ট্রিং (বা স্ট্রিং-এর সাথে সংখ্যা/অন্য ডেটা) জোড়া লাগিয়ে একটি নতুন স্ট্রিং তৈরি করার প্রক্রিয়া।


১. + অপারেটর দিয়ে Concatenation (সবচেয়ে সাধারণ উপায়)

JavaScript-এ + অপারেটর দুটি কাজ করে: যোগ করা এবং স্ট্রিং জোড়া লাগানো। অন্তত একটি অপারেন্ড String হলেই + জোড়া লাগানোর (Concatenation) কাজ করে।


let firstName = "Mohammad";
let lastName = "Abdullah";

let fullName = firstName + " " + lastName;
console.log(fullName); // "Mohammad Abdullah"



Implicit Type Coercion (নিজে থেকেই String হয়ে যাওয়া)
+-এর একপাশে String এবং অন্যপাশে Number (বা Boolean/null/undefined) থাকলে JavaScript অন্য পাশের মানটিকেও String-এ রূপান্তর করে জোড়া লাগায়:

console.log("Score: " + 95);        // "Score: 95"
console.log(10 + 20 + " items");    // "30 items"  (আগে 10 + 20 = 30, তারপর "30" + " items")
console.log("items: " + 10 + 20);   // "items: 1020" (আগে "items: " + "10", তারপর + "20")
console.log("Active: " + true);     // "Active: true"

শুধু + দিয়েই এমনটা হয়। -, *, / দিলে স্ট্রিংকে সংখ্যার মতো ব্যবহার করার চেষ্টা করে, যেমন "20" - 5 → 15।)



২. += (Compound Assignment) দিয়ে জোড়া লাগানো 
কোনো বিদ্যমান স্ট্রিংয়ের শেষে নতুন অংশ যুক্ত করতে += ব্যবহার করা যায়:


let message = "Hello";
message += ", ";
message += "Rangpur!";
console.log(message); // "Hello, Rangpur!"



৩. Template Literals / Template Strings (ব্যাকটিক ` দিয়ে)
আধুনিক JavaScript-এ স্পেস বা ভ্যারিয়েবল বসিয়ে স্ট্রিং জোড়া লাগানোর জন্য Backtick (`) এবং ${...} সবচেয়ে পরিষ্কার ও পঠনযোগ্য উপায়:


let a = 9;
let b = 4;
let mod = a % b;

let output = `${a} % ${b} = ${mod}`;
console.log(output); // "9 % 4 = 1"


Template Literals-এর বাড়তি সুবিধা:

${}-এর ভেতরে এক্সপ্রেশন চলে: ${a + b}, ${score * 2}, এমনকি ফাংশন কলও লেখা যায়।

Multi-line স্ট্রিং সহজ: \n না লিখেও একাধিক লাইনে স্ট্রিং লেখা যায়



সতর্কতা: concat()-এ null বা undefined দিলে সেটিকে "null" বা "undefined" স্ট্রিং বানিয়ে জোড়া লাগায়, কিন্তু বড় প্রজেক্টে সাধারণত + বা Template Literals বেশি ব্যবহার করা হয়।


৫. Array.prototype.join() (অনেকগুলো অংশ জোড়া লাগাতে)
লুপ বা অ্যারেতে অনেকগুলো স্ট্রিং থাকলে বারবার + না করে .join() ব্যবহার করা পরিষ্কার ও গুছানো:


let parts = ["2026", "11", "29"];
let dateStr = parts.join("-");
console.log(dateStr); // "2026-11-29"




৬. সবচেয়ে কমন ৩টি ভুল (যেখানে খেয়াল রাখা দরকার)
সংখ্যা যোগ করতে গিয়ে স্ট্রিং বানিয়ে ফেলা:


let x = "10";
let y = 5;
console.log(x + y);       // "105" (ভুল করে স্ট্রিং হয়ে গেল)
console.log(Number(x) + y); // 15 (আসল যোগফল)


স্পেস ভুলে যাওয়া:"Good" + "morning" করলে "Goodmorning" হয়; মাঝখানে স্পেস চাইলে "Good " + "morning" বা `${a} ${b}` দিতে হয়।

Strings are Immutable:

JavaScript-এ স্ট্রিং একবার তৈরি হলে তার ভেতরের ক্যারেক্টার বদলানো যায় না—প্রতিটি concatenation একটি নতুন স্ট্রিং তৈরি করে।




JavaScript-এ + অপারেটর বাম থেকে ডানে এক জোড়া করে কাজ করে। প্রতিটি জোড়ায় অন্তত একটি String থাকলে পুরো জোড়াটি String হয়ে যায়।


উদাহরণ ক: 10 + 20 + " items"
প্রথম জোড়া (10 + 20): দুটোই সংখ্যা (Number), তাই যোগ হবে → 30।

দ্বিতীয় জোড়া (30 + " items"): বামে সংখ্যা 30, ডানে স্ট্রিং " items"। যেহেতু একটি String আছে, তাই 30 হয়ে যাবে "30" → "30 items"।


উদাহরণ খ: "items: " + 10 + 20
প্রথম জোড়া ("items: " + 10): বামে String, ডানে Number। তাই 10 হয়ে যাবে "10" → "items: 10"।

দ্বিতীয় জোড়া ("items: 10" + 20): বামে এখন একটি String ("items: 10"), ডানে Number 20। তাই 20 হয়ে যাবে "20" → "items: 1020"।








Template Literals-এর উদাহরণ
ব্যাকটিক (`) এবং ${...} ব্যবহার করলে স্ট্রিং জোড়া লাগানো অনেক পরিষ্কার হয় এবং ভেতরে সরাসরি হিসাবও করা যায়:

let a = 10;
let b = 20;

let summary1 = `Total = ${a + b} items`;
let summary2 = `Values: ${a} and ${b}`;

console.log(summary1); // "Total = 30 items"
console.log(summary2); // "Values: 10 and 20"


${a + b}-এর ভেতরে প্রথমে 10 + 20 হিসাব হয়ে 30 হলো, তারপর তা স্ট্রিংয়ের ভেতরে বসে "Total = 30 items" তৈরি করল।

${a} এবং ${b} সরাসরি নিজেদের মান (10 ও 20) স্ট্রিংয়ে বসিয়ে দিল।









var num1 = 20;
var num2 = 30;
document.write("Num1 = " + num1 + " and Num2 = " + num2);

let firstName = "Abdullah";
let lastName = "Aziz";
let fullName = (firstName + " " + lastName);
console.log(fullName);

let result = 4 + "9";
console.log(result);
console.log(typeof result);

let results = "9" + 4;
console.log(results);
console.log(typeof results);

let result1 = 4 + 4 + "2";
console.log(result1);
console.log(typeof result1);

let result2 = "2" + 2 + 4;
console.log(result2);
console.log(typeof result2);

let result3 = 20 - "2";
console.log(result3);
console.log(typeof result3);

let result4 = 20 * "2";
console.log(result4);
console.log(typeof result4);

let result5 = 20 / "2";
console.log(result5);
console.log(typeof result5);

let result6 = 20 % "2";
console.log(result6);
console.log(typeof result6);

let result7 = 20 ** "2";
console.log(result7);
console.log(typeof result7);

parseInt() ব্যবহার করে (পূর্ণসংখ্যার জন্য)

যদি নিশ্চিত যে সংখ্যাটি একটি পূর্ণসংখ্যা (Integer), তবে এটি ব্যবহার করা ভালো। এটি স্ট্রিংয়ের শুরু থেকে সংখ্যা খুঁজে বের করতে পারে।

let str = "49.5";
console.log(parseInt(str)); // আউটপুট: 49 (দশমিকের পরের অংশ ফেলে দেয়)

Number(x)	যেকোনো কিছুকে নাম্বারে রূপান্তর	Number("10") ➡️ 10
parseInt(x)	স্ট্রিং থেকে পূর্ণসংখ্যা বের করা	parseInt("10.5") ➡️ 10
parseFloat(x)	স্ট্রিং থেকে দশমিক সংখ্যা বের করা	parseFloat("10.5") ➡️ 10.5



20 + "2" ➡️ "202" (String)

20 - "2" ➡️ 18 (Number)

20 * "2" ➡️ 40 (Number)

20 / "2" ➡️ 10 (Number)

20 % "2" ➡️ 0 (Number)

20 ** "2" ➡️ 0 (Number)

-, *, /, %, ** অপারেটরের আচরণ (Numeric Conversion)
এই অপারেটরগুলোর স্ট্রিং জোড়া লাগানোর কোনো কাজ নেই—এগুলো শুধুমাত্র গাণিতিক হিসাব (Math) করে।







let errorResult = 20 + "Aziz";
console.log(errorResult); // আউটপুট: "20Aziz" (এটি একটি String)

let errorResult = 20 - "Aziz";
console.log(errorResult); // আউটপুট: NaN (Not a Number)

let errorResult = 20 * "Aziz";
console.log(errorResult); // আউটপুট: NaN (Not a Number)

let errorResult = 20 / "Aziz";
console.log(errorResult); // আউটপুট: NaN (Not a Number)

let errorResult = 20 ** "Aziz";
console.log(errorResult); // আউটপুট: NaN (Not a Number)

let errorResult = 20 % "Aziz";
console.log(errorResult); // আউটপুট: NaN (Not a Number)


+ অপারেটর দেখলে একটি অংশ String ("Aziz"), তখন সে আর গাণিতিক যোগ করে না—সে সংখ্যা 20-কে স্ট্রিং "20" বানিয়ে পাশে জোড়া লাগিয়ে দেয় ("20Aziz")।

কিন্তু বিয়োগ, গুণ, ভাগ, পাওয়ার, আর ভাগশেষ—এই অপারেটরগুলো শুধু Number (সংখ্যা) নিয়ে কাজ করার জন্য তৈরি। 
এরা স্ট্রিং জোড়া লাগানোর কাজ করে না। তাই এরা যখন দেখে "Aziz" কোনো সংখ্যা নয়, তখন "Aziz"-কে জোর করে সংখ্যায় রূপান্তর করার চেষ্টা করে।

NaN কেন আসে?

JavaScript যখন "Aziz"-কে সংখ্যা বানাতে চায়, তখন দেখে এর ভেতরে কোনো অঙ্ক বা সংখ্যা নেই।

রূপান্তর ব্যর্থ হলে JavaScript একটি বিশেষ মান তৈরি করে, যার নাম NaN (Not a Number—অর্থাৎ এমন একটি হিসাবের ফল, যা সংখ্যা হিসেবে বৈধ নয়)।

এরপর সংখ্যা 20-এর সাথে সেই ব্যর্থ রূপান্তর (NaN) দিয়ে হিসাব করলে ফলাফলও NaN হয়ে যায়।

অপারেটর অনুযায়ী কী ঘটে?
স্ট্রিং জোড়া লাগানোর অপারেটর: 20 আর "Aziz" মিলে "20Aziz" হয়, কারণ এখানে সংখ্যায় রূপান্তর না করে স্ট্রিং হিসেবে যুক্ত করা হয়েছে।

অন্য গাণিতিক অপারেটরগুলো: "Aziz" সংখ্যায় রূপান্তর হতে না পেরে NaN তৈরি করে, তাই 20-এর সাথে সেই অপারেটরগুলো কাজ করলে আউটপুট আসে NaN।

বাড়তি একটি ছোট্ট তথ্য
মজার বিষয় হলো, JavaScript-এ NaN নিজেই typeof চেক করলে Number টাইপেরই একটি বিশেষ মান হিসেবে ধরা হয়—কিন্তু এর মান কোনো আসল সংখ্যা নয়।
