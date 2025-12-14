var FirstName = "muhammad";
var price = 800;
var age = 17;
var user1 = "muhammad yousuf";
var total_amount = 5000;

var illegalVariables = [
    "1user1",
    "my-name",
    "var",
    "user name",
    "@age"
];

document.write("<h2>LEGAL VARIABLES</h2>");
document.write("FirstName = " + FirstName + "<br>");
document.write("price = " + price + "<br>");
document.write("age = " + age + "<br>");
document.write("user1 = " + user1 + "<br>");
document.write("total_amount = " + total_amount + "<br><br>");

document.write("<h2>ILLEGAL VARIABLE NAMES</h2>");
for (var i = 0; i < illegalVariables.length; i++) {
    document.write(illegalVariables[i] + "<br>");
}
 