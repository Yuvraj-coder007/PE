//Two ways of writing the function
/*  1-> const fibo=function(n){
    if(n<=1){
        return n;
    }
    return fibo(n-1)+fibo(n-2);
}*/
/* 2->function fibo(n){
    if(n<=1){
        return  n;

    }
    return fibo(n-1)+fibo(n-2)
}
console.log(fibo(11))
*/

/*const sales="Toyota";
function Types(name){
    return name==="Honda"?name:"Sorry";
}

const car={mycar:"Saturn",getCar:Types("Honda"),special:sales};//object posses with key value pair which can be directly available 
console.log(car.mycar);
console.log(car.getCar);
console.log(car.special);
*/


/*const student={name:"Rom",age:21,hobby:"Cricket"};
for(const key in student){
    console.log(key,student[key]);
}*/


/*const fruits = ["Apple","Banana","Mango"];
for(const fruit of fruits){
    console.log(fruit);
}
for(const char of "JavaScript"){
    console.log(char);
}*/

const colors=["Red","Green","Blue"];
for(const[index,color] of colors.entries()){
    console.log(index,color);
}