if (true) {
  var a = 10;
  let b = 20;
  const c = 30;
}

console.log(a); // 10 -> `var` ব্লকের বাইরেও দেখা যায়
// console.log(b); // ReferenceError -> `let` শুধু `if` ব্লকের ভেতরে ছিল
// console.log(c); // ReferenceError -> `const` শুধু `if` ব্লকের ভেতরে ছিল




