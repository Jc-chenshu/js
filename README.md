# JavaScript 基础练习

JavaScript 课程练习，已按内容重命名。纯 Node 环境可运行的文件：

```bash
node lessons/abs.js
```

涉及 `document`（浏览器 DOM）的 `click-counter.js` 需要在浏览器中运行。

## 文件一览

| 文件 | 内容 |
|---|---|
| `lessons/hello.js` | `console.log("hello world")` |
| `lessons/hello-and-sum.js` | Hello World + 剩余参数求和 `sumNumbers(...nums)` 及测试用例 |
| `lessons/variables.js` | 变量声明（`let` / `const`）与数组遍历 |
| `lessons/loops.js` | `for` / `while` / `for...of` / `for...in` 循环，以及数组 `push` `pop` `shift` `unshift` `splice` 方法 |
| `lessons/abs.js` | 手写 `abs()` 绝对值函数 + 测试用例 |
| `lessons/object-methods.js` | 对象的属性与方法调用（`student.walk()` 等） |
| `lessons/click-counter.js` | 按钮点击计数器：`addEventListener` + 自增 + 控制台输出（需浏览器，页面里要有 `id="myButton"` 的按钮） |
