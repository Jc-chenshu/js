// 这是 JS 版 Hello World 基础代码
// 控制台输出 Hello World（最常用的方式）
console.log("Hello, World!");

function sumNumbers(...nums) {
    // 补充代码
  let a=0;
  for (let num of nums){
    a+=num;
  }
   return a;
}

// 测试用例
console.log(sumNumbers(1, 2, 3));      // 输出 6
console.log(sumNumbers(5, -1, 2, 10)); // 输出 16
console.log(sumNumbers());              // 输出 0