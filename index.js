console.log('CHV APPS');

//1.var 2.let 3.const---->variable types
//scope of a variable is difference between var and let var is functional scope let is an block scoped
let a = 1;
console.log(a);
a = "CHV";
console.log(a);
a=1.4;
console.log(a);
a=true;
console.log(a);
console.log("======================block==============================")
{
    var b = 10;
    console.log(b);
}
console.log("======================after block==============================")
console.log(b);

const c = "chv";
console.log(c);


