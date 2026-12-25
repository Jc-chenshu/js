let student = {
    name: '张三',
    age: 18,
    sex: '男',
    //方法
    walk: function () {
        console.log('正在走...')
    }
    
}
//访问对象身上的属性或方法
//1.对象.键名
//2.对象["键名"]
console.log(student.walk)
console.log(student["name"])
student.walk()
student["walk"]()