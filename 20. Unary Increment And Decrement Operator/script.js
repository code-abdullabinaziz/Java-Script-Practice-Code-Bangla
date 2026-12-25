<h3>Java Script Unary Increment and Decrement</h3>

JavaScript-এ Increment (++) এবং Decrement (--) অপারেটর দিয়ে কোনো ভেরিয়েবলের মান ১ করে বাড়ানো বা ১ করে কমানো হয়।
আগের C++ আলোচনার মতোই এখানেও আসল পার্থক্য হলো Prefix (++x, --x) আর Postfix (x++, x--)।



১. মূল নিয়ম: Prefix বনাম Postfix (লিস্ট)
Pre-increment (++x)

ভেরিয়েবলের মান (x): আগে 1 বাড়ে।

এক্সপ্রেশন থেকে যে মান ফেরত আসে: বাড়ার পরের নতুন মান।


let num = 5;

++num;

console.log(num); //6




Post-increment (x++)

ভেরিয়েবলের মান (x): পরে 1 বাড়ে।

এক্সপ্রেশন থেকে যে মান ফেরত আসে: বাড়ার আগের পুরোনো মান।

let num = 5;

num++;

console.log(num); //6



Pre-decrement (--x)

ভেরিয়েবলের মান (x): আগে 1 কমে।

এক্সপ্রেশন থেকে যে মান ফেরত আসে: কমার পরের নতুন মান।


let num = 5;

--num;

console.log(num);  //4



Post-decrement (x--)

ভেরিয়েবলের মান (x): পরে 1 কমে।

এক্সপ্রেশন থেকে যে মান ফেরত আসে: কমার আগের পুরোনো মান।


let num = 5;

num--;

console.log(num); 




মনে রাখার শর্টকাট:

আগে ++ / -- = আগে বদলাও, তারপর ব্যবহার করো।

পরে ++ / -- = আগে ব্যবহার করো, তারপর বদলাও।


Increment (++) এবং Decrement (--) অপারেটর মূলত ভেরিয়েবলের সাথেই ব্যবহার করা হয়—কারণ এগুলো মেমরিতে থাকা মানকে সরাসরি ১ করে বাড়ায় বা কমায়।



let num = 5; — ভেরিয়েবল ডিক্লেয়ারেশন (শুরুর মান 5)

++num; — Pre-increment (num হয় 6)

num++; — Post-increment (num হয় 7)

--num; — Pre-decrement (num হয় 6)

num--; — Post-decrement (num হয় 5)

console.log(num); — আউটপুট প্রিন্ট (5)





console.log-এ সরাসরি উদাহরণ


let x = 5;
console.log(++x); // 6 (আগে 5 -> 6, তারপর প্রিন্ট)
console.log(x);   // 6


let y = 5;
console.log(y++); // 5 (আগে 5 প্রিন্ট, তারপর 5 -> 6)
console.log(y);   // 6


let a = 10;
console.log(--a); // 9 (আগে 10 -> 9, তারপর প্রিন্ট)
console.log(a);   // 9


let b = 10;
console.log(b--); // 10 (আগে 10 প্রিন্ট, তারপর 10 -> 9)
console.log(b);   // 9






post Increment: 

let num = 5;

let test = num++;

console.log(test); //5

console.log(num); //6


test ভেরিয়েবল সম্পূর্ণ সচল এবং স্বাভাবিক; চাইলে পরে test দিয়ে যেকোনো কাজ বা হিসাব করা যাবে।

যে ভুল ধারণাটা হচ্ছে, তা হলো: "test-এ পুরোনো মান (5) আছে মানে সেটা 'অকেজো' বা 'তাৎক্ষণিক (temporary/dead)'।" 
আসলে test একটা সাধারণ ভেরিয়েবল, যার ভেতর শুধু num++-এর রিটার্ন করা পুরোনো মান 5 জমা হয়েছে।


let num = 5; → num-এর মান 5।

let test = num++; → Post-increment হওয়ায়:

আগে num-এর পুরোনো মান 5 test-এ কপি হলো।

তারপর num বেড়ে 6 হলো।

console.log(test); → 5

console.log(num); → 6


test দিয়ে পরের লাইনে কী কী করা যাবে
test কোনোভাবেই লক বা অকার্যকর নয়—যেমন: 


let num = 5;
let test = num++; // test = 5, num = 6

let total = test + 10; // 15 (স্বাভাবিক হিসাব)
test = test * 2;       // 10 (নতুন মানও বসানো যায়)
test++;                // 11 (increment-ও কাজ করে)

console.log(total, test, num); // 15 11 6


আগের মান সংরক্ষণ: লুপ বা কাউন্টার বাড়ানোর আগে "আগে কী ছিল" সেটা ধরে রাখার জন্য test-এর মতো ভেরিয়েবলে রাখা হয়।

স্ন্যাপশট/ব্যাকআপ: num বদলে গেলেও test নিজের জায়গায় স্বাধীনভাবে মান ধরে রাখে (primitive সংখ্যা হওয়ায় দুটির মেমরি আলাদা)।

let test = num++;-এ test "পুরোনো মানের ভেরিয়েবল" হলেও তা অকেজো নয়—এটি স্বাধীন let ভেরিয়েবল, তাই পরের লাইনে হিসাব, আপডেট বা ++ সবই করা যায়।


let amount = 5;

console.log(amount++) //5

console.log(amount); //6





pree Increment: 

let num = 5;

let test = ++num;

console.log(test);  //6

console.log(num); //6

এই কোডে Pre-increment (++num) ব্যবহার করা হয়েছে—তাই আগের উদাহরণের (num++) উল্টো ঘটনা ঘটে: test এবং num দুটির মানই 6 হয়।


ধাপে ধাপে ড্রাই-রান

let num = 5; → num-এর শুরুর মান 5।

let test = ++num; → Pre-increment হওয়ায়:

আগে num বেড়ে 5 থেকে 6 হয়।

তারপর সেই নতুন মান 6 test-এ অ্যাসাইন হয়।

console.log(test); → 6

console.log(num); → 6

আগের num++-এর সাথে তুলনা

let test = num++; → test পায় আগের মান (5), তারপর num হয় 6 (test = 5, num = 6)।

let test = ++num; → num আগে হয় 6, তারপর test পায় নতুন মান (6) (test = 6, num = 6)।


নোট করার এক লাইন:

let test = ++num;-এ আগে num আপডেট হয় (6), তারপর test সেই আপডেটেড মানই নেয়—তাই দুটোই সমান থাকে।



let amount = 5;

let result = 2 + ++amount;

console.log(result); //8

console.log(amount); //6

++amount হলো Pre-increment—তাই যোগের (+) আগেই amount বেড়ে 6 হয়ে যায়, আর তারপর 2 + 6 = 8 হিসাব হয়।

ধাপে ধাপে ড্রাই-রান
let amount = 5; → শুরুতে amount = 5।

let result = 2 + ++amount; লাইনে:

প্রথমে ++amount চলে: amount 1 বেড়ে 6 হয় (এবং এই এক্সপ্রেশনের মান হয় 6)।

তারপর + অপারেটর চলে: 2 + 6 → 8।

সবশেষে = চলে: result-এ 8 বসে।

console.log(result); → 8।

তুলনার জন্য amount++ হলে কী হতো?


let amount = 5;
let result = 2 + amount++; // আগে পুরোনো মান 5 নিয়ে 2 + 5 = 7, তারপর amount = 6
console.log(result); // 7
console.log(amount); // 6

নোট করার এক লাইন
2 + ++amount-এ ++ আগে amount-কে 6 করে, তাই 2 + 6 = 8; আর 2 + amount++ হলে 2 + 5 = 7 হতো।


Post-decrement


let num = 5;

let test = num--;

console.log(test); 

console.log(num);


এই কোডে Post-decrement (num--) ব্যবহার করা হয়েছে—তাই test পাবে পুরোনো মান 5, আর num কমে হবে 4।

ধাপে ধাপে ড্রাই-রান

let num = 5; → num-এর শুরুর মান 5।

let test = num--; → Post-decrement হওয়ায়:

আগে num-এর বর্তমান মান 5 কপি হয়ে test-এ বসে।

তারপর num 1 কমে 4 হয়।

console.log(test); → 5

console.log(num); → 4

আগের ++num-এর সাথে তুলনা

let test = ++num; → আগে বাড়ে (6), তারপর test = 6, num = 6।

let test = num--; → আগে test = 5 (পুরোনো মান), তারপর কমে num = 4।


নোট করার এক লাইন
let test = num--;-এ test পুরোনো মান (5) ধরে রাখে, আর num আপডেট হয়ে 4 হয় (test আগের মতোই স্বাধীন ভেরিয়েবল, তাই পরের লাইনে ব্যবহার করা যায়)।


let amount = 5;
let result = 2 + amount--;

console.log(result); // 7
console.log(amount); // 4


শুরুতে amount = 5।

আগে পুরোনো মান নেয়: amount-- এক্সপ্রেশনের মান 5।

তারপর + চলে: 2 + 5 → 7 (result-এ বসে)।

সবশেষে amount কমে: amount হয় 4।

একনজরে ৪টির তুলনা (amount = 5, 2 + ... ধরে)
2 + ++amount → amount হয় 6, result হয় 8

2 + amount++ → result হয় 7, amount হয় 6

2 + --amount → amount হয় 4, result হয় 6

2 + amount-- → result হয় 7, amount হয় 4

নোট করার এক লাইন:
2 + --amount = 2 + 4 = 6; আর 2 + amount-- = 2 + 5 = 7 (দুটোতেই শেষে amount কমে 4 হয়)।




Pree-decrement

let num = 5;

let test = --num;

console.log(test); //4

console.log(num); //4


এই কোডে Pre-decrement (--num) ব্যবহার করা হয়েছে—তাই test এবং num দুটির মানই কমে 4 হয়।

ধাপে ধাপে ড্রাই-রান

let num = 5; → num-এর শুরুর মান 5।

let test = --num; → Pre-decrement হওয়ায়:

আগে num 1 কমে 5 থেকে 4 হয়।

তারপর সেই নতুন মান 4 test-এ অ্যাসাইন হয়।

console.log(test); → 4

console.log(num); → 4


চারটি অপারেটরের শেষ তুলনা (num = 5 ধরে)

let test = ++num; → test = 6, num = 6

let test = num++; → test = 5, num = 6

let test = --num; → test = 4, num = 4

let test = num--; → test = 5, num = 4

নোট করার এক লাইন
let test = --num;-এ আগে num কমে 4 হয়, তারপর test সেই নতুন মানই নেয়—তাই দুটোই 4 দেখায়।


let amount = 5;
let result = 2 + --amount;

console.log(result); // 6
console.log(amount); // 4

শুরুতে amount = 5।

আগে --amount চলে: amount 1 কমে 4 হয় (এক্সপ্রেশনের মান 4)।

তারপর + চলে: 2 + 4 → 6।

= দিয়ে result-এ 6 বসে।




আলাদা লাইনে একা বসালে (num++; vs ++num;) কোনো পার্থক্য নেই; আসল পার্থক্যটা ধরা পড়ে তখনই, 
যখন এদের রিটার্ন ভ্যালু নিয়ে কাজ করতে গেলে (যেমন let test = num++;, console.log(++num);, বা arr[i++])।

একা থাকলে: একই কাজ

let a = 5, b = 5;
a++; // a = 6
++b; // b = 6

এখানে কোনো রিটার্ন ভ্যালু ধরা বা ব্যবহার করা হচ্ছে না, তাই দুটোই শুধু ভেরিয়েবলকে 1 বাড়িয়ে দেয়।



রিটার্ন ভ্যালু ব্যবহার করলে: আসল পার্থক্য

Prefix (++x, --x): আগে ভেরিয়েবল বদলায় → নতুন মান ফেরত দেয়।

Postfix (x++, x--): আগে পুরোনো মান ফেরত দেয় → তারপর ভেরিয়েবল বদলায়।

let x = 5;
let r1 = x++; // r1 = 5 (পুরোনো মান), x = 6

let y = 5;
let r2 = ++y; // y = 6, r2 = 6 (নতুন মান)



বাস্তবে পার্থক্যটা কোথায় বাগ তৈরি করে?
  
অ্যারে/লিস্ট ইনডেক্সে: arr[i++] আগে বর্তমান ইনডেক্সে পড়ে তারপর i বাড়ায়; arr[++i] আগে i বাড়িয়ে তারপর পড়ে।

কন্ডিশন/হিসাবে: if (count++ === 3) আর if (++count === 3) দুটির রেজাল্ট আলাদা হবে।

Side effect (নিজের মান বদলানো): Prefix ও Postfix দুটোতেই এক।

Return value (এক্সপ্রেশনের ফল): Prefix নতুন মান দেয়, Postfix পুরোনো মান দেয়।












Assignment-এর সাথে ধাপে ধাপে ড্রাই-রান


let x = 3;
let r1 = ++x; // x হয় 4, r1 হয় 4

let y = 3;
let r2 = y++; // r2 হয় 3, তারপর y হয় 4

let z = 3;
let r3 = --z; // z হয় 2, r3 হয় 2

let w = 3;
let r4 = w--; // r4 হয় 3, তারপর w হয় 2

console.log(r1, x); // 4 4
console.log(r2, y); // 3 4
console.log(r3, z); // 2 2
console.log(r4, w); // 3 2



Array Indexing-এ উদাহরণ:

const items = ["apple", "banana", "mango", "cherry"];
let i = 0;

console.log(items[i++]); // "apple"  (আগে items[0] নেয়, তারপর i হয় 1)
console.log(items[i]);   // "banana" (এখন i = 1)
console.log(items[++i]); // "mango"  (আগে i হয় 2, তারপর items[2] নেয়)




for লুপ ও কাউন্টারে উদাহরণ:

// ১ থেকে ৫ পর্যন্ত
for (let i = 1; i <= 5; i++) {
  console.log(i); // 1, 2, 3, 4, 5
}

// ৫ থেকে ১ পর্যন্ত উল্টো
for (let i = 5; i >= 1; i--) {
  console.log(i); // 5, 4, 3, 2, 1
}




JavaScript-এর বিশেষ আচরণ ও সতর্কতা
স্ট্রিং-এর সাথে ++ (Type Coercion):
JavaScript-এ সংখ্যার স্ট্রিং-এর ওপর ++ চালালে সেটি সংখ্যায় রূপান্তর হয়ে 1 বাড়ে:

let s = "10";
s++;
console.log(s, typeof s); // 11 "number"


const-এ চলে না:
const c = 5; c++; দিলে TypeError হবে, কারণ c-এর মান বদলানো যায় না।

Literal বা undefined-এ চলে না:
++5; দিলে SyntaxError (বাম পাশে ভেরিয়েবল থাকতে হবে)।
let u; u++; দিলে NaN হয় (কারণ undefined সংখ্যায় রূপান্তর হলে NaN হয়)।

একই লাইনে জটিল এক্সপ্রেশন এড়িয়ে চলুন:
let n = 5; let res = n++ + ++n; — এমন কোড পড়া কঠিন এবং বাগ তৈরি করে; আলাদা লাইনে লিখলে ভুল কমে।









Increment ++  operator
Decrement --  operator
Syntax:
a++
OR
++a

let r = 10;
console.log(r++);
console.log(r);

let m = 10;
console.log(++m);
console.log(m);

a = 5
++a;          // a becomes 6
a++;          // a becomes 7
--a;          // a becomes 6
a--;          // a becomes 5

Increment ++ operator
Postfix a++
Prefix ++a


Decrement -- operator
Postfix Decrement a--
Prefix Decrement  --a


Unary Increment (++) Operator
//Postfix
let x = 12;
let y = x++;
console.log(x);
console.log(y);

// Prefix
x = 10;
y = ++x;
console.log(x);
console.log(y);

Unary Decrement (--) Operator
let x = 8;
let y = x--;
console.log(x);
console.log(y);

x = 15;
y = --x;
console.log(x);
console.log(y);
