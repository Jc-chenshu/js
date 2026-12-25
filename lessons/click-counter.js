// 定义变量c，初始值为0
let c = 0;

// 查找页面中的按钮元素（假设按钮的id为'myButton'）
const button = document.getElementById("myButton");

// 为按钮添加点击事件监听器
button.addEventListener("click", function () {
  // 每次点击时，c的值加1
  c++;

  // 在控制台打印按钮被点击的次数
  console.log(`按钮被点击了 ${c} 次`);
});
