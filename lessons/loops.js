//循环
// let arr=[1,true,"hello"];
// for循环
// for(let i=0;i<3;i++){
//     console.log(arr[i])
// }

//while循环
// let i=0;
// while(i<3){
//     console.log(arr[i])
//     i++;
// }

//for...of迭代（循环）
// for(let item of arr){
//     //item是arr的元素
//     console.log(item)
// }
// for(let item in arr){
//     //item是arr的索引
//     console.log(item)
// }

let arr =[1,2,3]
arr.push(4)//在数组末尾添加元素（入栈）
console.log(arr)
arr.pop()//删除数组末尾的元素（出栈）
console.log(arr)
arr.shift()//删除数组第一个元素
console.log(arr)
arr.unshift(0)//在数组开头添加元素
console.log(arr)
arr.splice(1,1)//从索引1开始删除1个元素
console.log(arr)
arr.splice(3)
console.log(arr)
