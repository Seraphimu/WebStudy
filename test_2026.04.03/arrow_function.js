// Arrow Functions

// Arrow functions allow us to write shorter function syntax:
// 

// const hello = function() {
//     return "Hello, World"
// }

// const hello = () => {
//     return "Hello"
// }

// It gets shorter! If the function has only one statement, 
// and the statement returns a value, you can remove the brackets 
// and the return keyword:

//这个Hello有些像C++里的函数指针
const hello = () => "hello, world"
console.log(hello());

// hello = (val) => "Hello " + val;

// console.log(hello(114514));