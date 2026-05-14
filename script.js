//create a program 
var a = 12
var a = ++a;
document.write(a)

var b = 34;
var b = b++;
document.write("<br>" + b);

var c = 23;
var c = --c;
document.write("<br>" + c);

var d = 55;
var d = d--;
document.write("<br>" + d);

//output of pre-increment and post-decrement
var a = 3;
var b = 1;
var c = --a - --b + ++b + b--;
document.write("<br>" + c);

// value of --a 
var valueofA = "--a is : 2"         //--a pre-decrement of a value becomes 2
document.write("<br>" + valueofA);

var valueofAB = "--a - --b is : 2"   // --b predecrement of value b becomes 0
document.write("<br>" + valueofAB);

var valueofABB = "--a - --b + ++b is : 4"   //preincrement of value b becomes 2
document.write("<br>" + valueofABB);

var valueofABBB = "--a - --b + ++b + b-- is : 5"    // post decrement of value b becomes 1
document.write("<br>" + valueofABBB);
// 2-0+2+1=5

//greeting program 
var name = prompt("enter your name");
alert("hello" + " " + name + " " + "welcome" + "!");

//create table
var number = prompt("enter a number");
if (number == null) {
    number = 5;
}
document.write("<br> table of :" + "" + number + "<br>");

document.write(number + "x" + " " + "1" + "=" + number * 1 + "<br>")
document.write(number + "x" + "" + "2" + "=" + number * 2 + "<br>")
document.write(number + "x" + "" + "3" + "=" + number * 3 + "<br>")
document.write(number + "x" + "" + "4" + "=" + number * 4 + "<br>")
document.write(number + "x" + "" + "5" + "=" + number * 5 + "<br>")
document.write(number + "x" + "" + "6" + "=" + number * 6 + "<br>")
document.write(number + "x" + "" + "7" + "=" + number * 7 + "<br>")
document.write(number + "x" + "" + "8" + "=" + number * 8 + "<br>")
document.write(number + "x" + "" + "9" + "=" + number * 9 + "<br>")
document.write(number + "x" + "" + "10" + "=" + number * 10 + "<br>")

//marksheet
document.write("<br> subject "  + ""  + "" + "total marks " + ""  + "" + "obtained marks " + ""  + ""  + "" + "percentage")
document.write("<br> english "  + ""  + "" + "100 " + ""  + "" + " " + "80"  + ""  + "" + "")
document.write("<br> urdu"  + ""  + "" + " " + "100"  + "" + " " + "90"  + ""  + "" + "")
document.write("<br> maths"  + ""  + "" + "100" + ""  + "" + "70 " + ""  + ""  + "" + "")

var english = "<br>for english"
document.write(english)
var obtainedmarks  = 80;
document.write( "<br> obtained marks =" + obtainedmarks);
var totalmarks  = 100;
document.write( "<br> total marks=" + totalmarks);
var percentage  = 80/100*100;
document.write( "<br> percentage =" + percentage);

var urdu = "<br>for urdu"
document.write(urdu)
var obtainedmarks  = 90;
document.write( "<br> obtained marks =" + obtainedmarks);
var totalmarks  = 100;
document.write( "<br> total marks=" + totalmarks);
var percentage  = 90/100*100;
document.write( "<br> percentage =" + percentage);


var maths = "<br>for english"
document.write(maths)
var obtainedmarks  = 80;
document.write( "<br> obtained marks =" + obtainedmarks);
var totalmarks  = 100;
document.write( "<br> total marks=" + totalmarks);
var percentage  = 70/100*100;
document.write( "<br> percentage =" + percentage);











