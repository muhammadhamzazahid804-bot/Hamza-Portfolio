let number=document.querySelector(".number");
let counter=0;
setInterval(() => {
   if (counter == 95){
    clearInterval();
   } 
   else{
    counter += 1;
  number.innerHTML = counter +"%"
   }
}, 30);

let number1=document.querySelector(".Number");
let counter1=0;
setInterval(() => {
   if (counter1 == 90){
    clearInterval();
   } 
   else{
    counter1 += 1;
  number1.innerHTML = counter +"%"
   }
}, 30);
let number2=document.querySelector(".number2");
let counter2=0;
setInterval(() => {
   if (counter2 == 25){
    clearInterval();
   } 
   else{
    counter2 += 1;
  number2.innerHTML = counter +"%"
   }
}, 30);
let number3=document.querySelector(".number3");
let counter3=0;
setInterval(() => {
   if (counter3 == 65){
    clearInterval();
   } 
   else{
    counter3 += 1;
  number3.innerHTML = counter +"%"
   }
}, 30);
let number4=document.querySelector(".number4");
let counter4=0;
setInterval(() => {
   if (counter4 == 75){
    clearInterval();
   } 
   else{
    counter4 += 1;
  number4.innerHTML = counter +"%"
   }
}, 30);

let number5=document.querySelector(".number5");
let counter5=0;
setInterval(() => {
   if (counter5 == 50){
    clearInterval();
   } 
   else{
    counter5 += 1;
  number5.innerHTML = counter +"%"
   }
}, 30);

function showsidebar(){
    const sidebar = document.querySelector('.sidebar');
    console.log(sidebar);
    sidebar.style.display = 'flex';
}
function hidesidebar(){
   const sidebar = document.querySelector('.sidebar');
    console.log(sidebar);
    sidebar.style.display = 'none';
}
