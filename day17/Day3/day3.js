// console.log("Hello, World!");
// {
//     var name = "Harini";
// }
// console.log(name);

// {
//     let num = 11;
//     console.log(num);

// }
// const num1 = 16;
// console.log(num1);

// let num2 = "Harini";
// console.log(typeof num2);

// var num3 = 20;
// console.log(typeof num3);

// let stu = true;
// let stu1 = null;
// let stu2;
// console.log(typeof stu);
// console.log(typeof stu1);
// console.log(typeof stu2);

// let furit = ["apple", "bannana", "carrot"];
// console.log(furit);
// console.log(furit[0]);
// console.log(furit[2]);

// //Object
// let person ={name:"Harini", age:20, city:"Chennai"};
// console.log(person);
// console.log(person.name);
// console.log(person.age);

// //Operaters

// let a = 10;
// let b = 20;
// console.log(a--);
// console.log(a);

// console.log("10"==10);
// console.log("10"===10);
// console.log(10==10);
// console.log(10===10);

// console.log(true && true);
// console.log(true || false);
// console.log(!false);

// console.log(2^3);

// console.log(a=b);

// console.log((2<3)?2:3);

// let dell = 30000;
// let lenovo = 40000;
// if(dell<lenovo){
//     console.log("Dell");
// }
// else{
//     console.log("Lenovo");
// }

// let bike = 50000
// switch(bike){
//     case 10000:console.log(10000);
//     break;
//     case 50000:console.log(50000);
//     break;
//     case 60000:console.log(60000);
//     break;
//     default:console.log("No bike");
//     break;
// }

// let i=0;
// while(i<5){
//     console.log(i+1);
//     i++;
// }

// let i=1;
// for(i=1;i<=10;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// for(i=1;i<=20;i++){
//     console.log(i+"x"+"5"+"="+i*5);
// }

// let num = [1,2,3,4,5,6,7,8,9,10];
// console.log(num[3]);
// console.log(num.length);

// for(i=0;i<num.length;i++){
//     console.log(num[i]);
// }

// let display = (val1, val2)=>{
//     console.log(val1+val2);
// }
// display(10,20);


// let display = (val1, val2)=>{
//     console.log(val1+val2);
// }
// let output=display(10,20);
// console.log(output);
// console.log(display(10,20));

// function greet(name){
//     console.log("Hello "+name);
// }
// function ProcessStudent(name,fun){
//     console.log("ProcessStudent...");
//     fun(name);
// }
// ProcessStudent("Harini", greet);

ProcessStudent("Harini",greet);
const getStudent = new Promise((resolve, reject)=>{
    async function displayStudent(){
        console.log("Fetching Student...");
        const result = await getStudent;
        console.log(result);
        console.log("Student Fetched");
    }
    displayStudent();
})