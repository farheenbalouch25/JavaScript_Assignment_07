// chapter 35 to 38

// question 1

// function date(){
//     var date = new Date();
//     console.log(date);
    
// }

// date();

// question 2

// function Fullname(){
//     var Firstname ="farheen";
//         var Lastname ="Balouch";

//         console.log(Firstname + Lastname);
        
// }
// Fullname();

// question 3

// function sum(num1, num2){
//     var  add= num1 + num2;
   
//     return add;
// }

//  var getVAL=   sum(20,30);  
//  console.log(getVAL);
 


// question 4

// function sum(num1,num2){
// return num1 * num2;
// }
// var getVAL = sum(23,12);
// console.log(getVAL);


// question 5

// function square(num){
//     return num * num;
    
// }
// console.log(square(10));
// console.log(square(30));


// question 6
// function factorial(n){
//     var result = 1;
//     for(var i = 1; i <= n; i++){
//         result = result * i;
//     }
//     return result;
// }
// var number = +prompt("Enter a number")
// console.log("factorial of: "+number + " "+  "is"+ " "+ factorial(number));

// question 7

// function userinput(num1,num2){
//     return num1 +num2;

// }

// var num1 = +prompt("Enter a starting number");

// var num2 = +prompt("Enter a ending number");

// var getVAL= userinput(num1,num2);
// console.log("Sum of numbers: " + getVAL);

// question 8

// function computeHypo(){
   
//     var base = 40;
//     var perpendicular = 10;

   
//     var Hypotenuse = Math.sqrt( base* base + perpendicular*perpendicular);

//     console.log("Hypotenuse  is equal to  " ,Hypotenuse);
    


// }
// computeHypo();


// question 9

// function calculateArea(width , height){

// return width * height;

// }
// var area1 = calculateArea(10, 50);

// console.log("Area (argument as values) " + area1);

// var w = 10;
// var h = 5;

// var area2= calculateArea(w,h);
// console.log("Area (argument as variable) " + area2);

// question 10

// function palindrome(word){
//     var length = word.length;
//     var reverse = "";
//     for(var i = length - 1; i >= 0; i--){
//         reverse = reverse +word[i];
       
//     }
//      if (reverse === word) {
//             console.log("its a palindrome");
            
            
//         } else{
//             console.log("its not a palindrome");

//         }
    
// }

// var words = prompt("Enter a word")

// palindrome(words);


// question 11

// function checkcapitalized(word){
//     var capitalizedWord= word.charAt(0).toUpperCase()+word.slice(1).toLowerCase();

//     console.log(capitalizedWord);
    

// }


// var word = prompt("Enter a words");

// checkcapitalized(word);

// question 12

// function Checklongestword(){
//     var sentence = "i am learning web development course ";

//     var word = sentence.split(" ");
//     var longestword = "";

//     for(var i = 0; i < word.length; i++){
//          if (word[i].length > longestword.length) {
//         longestword= word[i];
        
//     }

//     }
//     console.log("The longest word is : ",longestword);
  
// }

// Checklongestword();

// question 13

// function countletter(string , letter){
//     var count = 0;
//     for (var i = 0; i< string.length; i++){
//         if (string[i] === letter) {
//             count++;
            
//         }
//     }
//     console.log("The letter "+ letter +"apears",count,"times in",string);

    
// }
// countletter("farheenbalouch ","a")


// question 14

// function  calcCircumfernce(){
//     var radius = 12;
//     var pi= 3.14;
//     var Circumfernce = 2* pi* radius;

//     console.log("The circumference is:",  Circumfernce);
    
// }
// calcCircumfernce();

// function calcArea(){
//     var r = 4;
//     var p = 3.14;
//     var AreaOfCircle= p* r*r;
//     console.log( "Area of circle is:" , AreaOfCircle);
    
// }
// calcArea();


// chapter 38 to 42

// question 1

// function sum(a,b){
//     alert(a+b);
    
// }
// sum(10,30)

// question 2

// function FindYear(year){
//     if (year % 400 == 0) {
//            alert(year+  " is a LeapYear");

        
//     }
     
//    else if (year % 100 == 0) {
//          alert(year+ " is Not a LeapYear");
        
//     }
//     else if (year % 4 == 0) {
//      alert(year +" is a LeapYear");

        
//     } else{
//          alert(year+  " is Not a LeapYear");

//     }
// }

// var year = +prompt("Enter a year");

// FindYear(year);

// question 3

// function semiparameter(a,b,c){
  
//     return S = (a+b+c)/2;
  
// }

// function AreaofTriangle(a,b,c){
//     var S = semiparameter(a,b,c);
//     var area = Math.sqrt(S*(S- a)*(S - b)*(S - c));
//     alert("semi-parameter: "+S+"\n Area of triangle : "+area.toFixed(3));
// }

// AreaofTriangle(20,8,12);

// question 4

// function findAverage(m1,m2,m3){
//     return(m1 + m2+m3)/3;

// }
// function findPercentage(m1,m2,m3){
//     var totalMarks = m1+m2+m3;
//     var percentage = (totalMarks/ 300)* 100;
//     return percentage;
// }

// function mainFunction(){
//       var m1 = +prompt("Enter marks of subject 1 (out of 100): ");
//         var m2 = +prompt("Enter marks of subject 2 (out of 100): ");
//           var m3 = +prompt("Enter marks of subject 3 (out of 100): ");

//           var avg= findAverage(m1,m2,m3);
//           var per = findPercentage(m1,m2,m3);

//           alert("Average Marks: " + avg.toFixed(2)+ "\npercentage:" +per.toFixed(2)+"%");



// }
// mainFunction();


// question 5

// function indexOf(str,char){
//     for(var i = 0; i < str.length; i++){
//         if (str[i] === char ) {
//             return i;
            
//         }
//     }
//     return -1;

// }

// alert(indexOf( "Pakistan ", "t"));
// alert(indexOf("Hello","z"));

// question 6

// function deleteVowels(sentence){
//     var result ="";
//     var vowels = "aeiouAEIOU";
//     for(var i = 0; i < sentence.length; i++){
//         if (vowels.indexOf(sentence[i]) === -1) {
//             result = result + sentence[i];
            
//         }
//     }
// return result;
// }
// alert(deleteVowels("Hey My name is farheen balouch "));

// question 7

// function countVowels(text){
//     var count = 0;
    

//     for (var i = 0; i < text.length -1; i++){
//         var pair = text[i].toLowerCase() + text[i+ 1].toLowerCase();
     
//      switch (pair) {
//             case "aa":
//             case "ae":
//             case "ai":
//             case "ao":
//             case "au":
//             case "ea":
//             case "ee":
//             case "ei":
//             case "eo":
//             case "eu":
//             case "ia":
//             case "ie":
//             case "ii":
//             case "io":
//             case "iu":
//             case "oa":
//             case "oe":
//             case "oi":
//             case "oo":
//             case "ou":
//             case "ua":
//             case "ue":
//             case "ui":
//             case "uo":
//             case "uu":
//                 console.log("Found:",pair);
               
//                 count++;
//                 break;

//     }


// }

// console.log("Total vowels: ",count);

// return count;
// }
// countVowels("PleasE read this application and give me gratuity");

// question 8

// function Meters(km){
//     return km * 1000;
// }
// function Feet(km){
//     return km * 3280.84;
// }

// function Inches(km){
//     return km * 39370.1;
// }

// function CM(km){
//     return km * 100000;
// }

// var km = +prompt("Enter distance in kilometers:");

// console.log("Meters:"+Meters(km)+
// "\nFeet:"+Feet(km).toFixed(2)+
// "\nInches:"+Inches(km).toFixed(2)+
// "\nCM:"+CM(km));

// question 9

// function calculateOvertime(hoursWorked){
//     if (hoursWorked > 40) {
//         var overtimeHours = hoursWorked - 40;
//         var OverTimePay = overtimeHours * 12;

//         return OverTimePay;
        
//     }else{
//         return 0;
//     }
// }

// var hours = +prompt("Enter total hours worked:")
// console.log("overtime pay: Rs "+ calculateOvertime(hours));


// question 10

// function cashier(amount){
//     var hundreds = Math.floor(amount / 100);
//     amount = amount % 100;

//     var fifties = Math.floor(amount / 50);
//     amount = amount % 50;

//     var tens =  Math.floor(amount / 10);

//     console.log("100 notes:" +hundreds + 
//         "\n50 notes: " +fifties + 
//          "\n10 notes: "+ tens
//     );
    
// }
// var amount = +prompt("Enter amount to withdraw:");
     
// cashier(amount);


// chapter 43 to 48

// question 1




