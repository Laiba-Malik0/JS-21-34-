document.writeln(`<h1>Assignment:Chap <b>21 to 34</b></h1>`)
// //Q1:

 var firstName = prompt("Enter your first name:");
 var lastName = prompt("Enter your last name:");

// Greeting 
 var fullName = firstName + " " + lastName;
alert("Assalam o Alaikum & Welcome to Js, " + fullName + "!");

//Q2:

    var userInput = prompt("Enter your favourit phone model")
    document.writeln(`Your favourite model is:`+ userInput);

    document.writeln(`The length of your input is:`+ userInput.length);
document.writeln(`<hr>`)
//Q3:

    var word = prompt("Enter a word:")
document.writeln(`You entered a string:` + word);

    var character = prompt("Enter the character,you want to find the index of")
    var index = word.indexOf(character);

      document.writeln("The index of '" + character + "' in the word '" + word + "' is: " + index);
document.writeln(`<hr>`)


//Q4:

var wordd = prompt("Enter a word:")
 document.writeln(`You entered a string:` + wordd);
document.writeln(`<br>`)

var character = prompt("Enter the character,you want to find the index of")
var lastindex = wordd.lastIndexOf(character);

document.writeln("Here's you are getting the last index of '" + character + "' in the word '" + wordd + "' is: " + lastindex);
document.writeln(`<hr>`)

//Q5:

var country = "Pakistani"
var pakistan = country.charAt(3)
document.writeln(`String:` + country);
 document.writeln(`<br>`)
document.writeln(`The character at the index 3 is:`+pakistan );
document.writeln(`<hr>`)
//Q6:same as Q1 because i already used concat method

//Q7:

 var city = "Hyderabad";
    var replaceCity = city.replace("Hyder", "Islam");

    document.writeln("Original City: " + city + "<br>");
    document.writeln("After replacement: " + replaceCity);
document.writeln(`<hr>`)

//Q8:
var text = "Hello there!My self LaibaMalik and I'm learning web dev and I have completed my intermediate and now I have started my graduation era";

document.writeln("The text before conversion: " + text + "<br>");
var newText = text.replace(/and/g, "&");

document.writeln("The text after conversion: " + newText);
document.writeln(`<hr>`)
//Q9:
var string = "123";
document.writeln("Type before conversion: " + typeof string + "<br>");

var num = Number(string);
document.writeln("Converted Value: " + num + "<br>");
document.writeln("Type after conversion: " + typeof num);
document.writeln(`<hr>`)

//Q10:
    var things = prompt("Enter any dryfruit name").toUpperCase()
    document.writeln(things)
document.writeln(`<hr>`)

//Q11:
var user_input = prompt("Enter a word");
var titleCase = user_input.slice(0, 1).toUpperCase() + user_input.slice(1).toLowerCase();

document.writeln("Title Case: " + titleCase);
document.writeln(`<hr>`)


//Q12:
var num = 127.77777;
document.writeln("Type before conversion: " + typeof num + "<br>");

var string = num.toString().replace(".", "");
document.writeln("Converted Value: " + string + "<br>");
document.writeln("Type after conversion: " + typeof string);
document.writeln(`<hr>`)

//Q13:
var username = prompt("Enter your username:");

// invalid characters code
var invalidChars = [33, 44, 46, 64];
var isValid = true;

for (var i = 0; i < username.length; i++) {
  var charCode = username.charCodeAt(i);
  /// if invalid character found
  if (invalidChars.indexOf(charCode) !== -1) {
    isValid = false;
    break;
  }
}

if (isValid) {
  document.writeln("Valid username: " + username);
} else {
  alert("Invalid username! Please do not use @ , . !");
}
document.writeln(`<hr>`)

//Q14:
// Bakery items ka array
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// User input
var userInput = prompt("Welcome to Malik's Bakers! What do you want to order?");

// Case-insensitivity
var item = userInput.toLowerCase();

// indexOf method
var index = A.indexOf(item);

if (index !== -1) {
  document.writeln(userInput + " is available at index " + index + " in our bakery.");
} else {
  document.writeln("We are sorry, " + userInput + " is not available in our bakery.");
} document.writeln(`<hr>`)
//Q15:



var password = prompt("Enter your password:");

var hasLetter = false;
var hasNumber = false;

//length of pass
if (password.length < 6) {
  document.writeln("Password must be at least 6 characters long!");
}
// if pass is starting with num
else if (!isNaN(password[0])) {
  document.writeln("Password should not start with a number!");
}
else {

  for (var i = 0; i < password.length; i++) {
    var ch = password[i];

    if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) {
      hasLetter = true;
    }
    else if (ch >= "0" && ch <= "9") {
      hasNumber = true;
    }
  }

  if (hasLetter && hasNumber) {
    document.writeln("Password is valid ✅");
  } else {
    document.writeln("Password must contain both alphabets and numbers!");
  }

}
document.writeln(`<hr>`)


//Q16:

var university = "Dawood University of Engineering and Technology";

// splitting
var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
  document.writeln(arr[i] + "<br>");
}
document.writeln(`<hr>`)


//Q17:

var pakistan = "Pakistan";
var countryy = pakistan.length - 1;
document.writeln(`Last character is : ${countryy} `);


document.writeln(`<hr>`)

//Q18:

var text = "The quick brown fox jumps over the lazy dog";
var lowerText = text.toLowerCase();

// splitting words
var words = lowerText.split(" ");

var count = 0;
// count the splitting words
for (var i = 0; i < words.length; i++) {
  if (words[i] === "the") {
    count++;
  }
}

document.writeln("Text: " + text + "<br>");
document.writeln("Number of occurrences of word 'the': " + count);
document.writeln(`<hr>`)


//chap 26 to 30
//Q1:
var num = +prompt("Enter a positive integer:");

//calculation
var roundOff = Math.round(num);
var floorVal = Math.floor(num);
var ceilVal = Math.ceil(num);

// results
document.writeln("Number: " + num + "<br>");
document.writeln("Round off value: " + roundOff + "<br>");
document.writeln("Floor value: " + floorVal + "<br>");
document.writeln("Ceil value: " + ceilVal + "<br>");
document.writeln(`<hr>`)

//Q2:
var num = +prompt("Enter a negative number:");

// calculation for neg int
var roundOff = Math.round(num);
var floorVal = Math.floor(num);
var ceilVal = Math.ceil(num);

// Display results
document.writeln("Number in neg: " + num + "<br>");
document.writeln("Round off value in neg: " + roundOff + "<br>");
document.writeln("Floor value in neg: " + floorVal + "<br>");
document.writeln("Ceil value in neg: " + ceilVal + "<br>");
document.writeln(`<hr>`)

//Q3:

// user se number lena
var num = +prompt("Enter any integer (positive or negative):");

// absolute value find karna
var absValue = Math.abs(num);

// result show karna
document.writeln("Number: " + num + "<br>");
document.writeln("Absolute value: " + absValue);
document.writeln(`<hr>`)

//Q4:

// random dice number 
var dice = Math.floor(Math.random() * 6) + 1;

// display in browser
document.writeln("Random dice value: " + dice);

document.writeln(`<hr>`)
//Q5:
// random number
var toss = Math.floor(Math.random() * 2) + 1;

// 
var result = (toss === 1) ? "Head" : "Tail";

// result
document.writeln(toss + ': ' + " Random coin value is: " + result);

document.writeln(`<hr>`)

//Q6:
var randomNum = Math.floor(Math.random() * 100) + 1;
document.writeln(`The random num between 1 to 100 is:` + " " + randomNum);
document.writeln(`<hr>`)


//Q7:
// User input 
var userInput = prompt("Enter your weight:");

//Number parsing
var weight = parseFloat(userInput);

// Result 
document.writeln("Your weight is: " + weight + " kilograms");
document.writeln(`<hr>`)

//Q8:
//random num
var secretNumber = Math.floor(Math.random() * 10) + 1;

// user input
var userGuess = +prompt("Guess the secret number (between 1 and 10):");

// comparison
if (userGuess === secretNumber) {
  document.writeln("Congratulations! You guessed the right number: " + secretNumber);
} else {
  document.writeln("Try again! you are close to right number");
}

document.writeln(`<hr>`)


//chapter(31 to 34)
//Q1:
var date = new Date()
document.writeln(date);
document.writeln(`<hr>`)
//Q2:
//months array
var months = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

var today = new Date();
var currentMonth = months[today.getMonth()]; //getting month

document.writeln("Current month is: " + currentMonth);
document.writeln(`<hr>`)

//Q3:

var today = new Date();
var dayShort = today.toString().slice(0, 3);

alert("Today is: " + dayShort);
document.writeln(`<hr>`)

//Q4:

var today = new Date();
var dayIndex = today.getDay(); // 0 = Sunday, 6 = Saturday

if (dayIndex === 0 || dayIndex === 6) {
  alert("It's Fun day");
} else {
  alert("It's a working day");
}
document.writeln(`<hr>`)

//Q5:

var today = new Date();
var currentDate = today.getDate(); // current date (1 - 31)

if (currentDate < 16) {
  document.writeln("Its the mid of month");
} else {
  document.writeln("Its the ending of month");
}

document.writeln(`<hr>`)
//Q6:
var now = new Date();

// milliseconds 
var ms1970 = now.getTime();

// minutes 
var minutes1970 = ms1970 / (1000 * 60);

document.writeln("Milliseconds since midnight, Jan 1, 1970: " + ms1970 + "<br>");
document.writeln("Minutes since midnight, Jan 1, 1970: " + minutes1970);
document.writeln(`<hr>`)

//Q7:

var now = new Date();
var hours = now.getHours();

if (hours < 12) {
  document.writeln("It's AM");
} else {
  document.writeln("It's PM");
}


document.writeln(`<hr>`)

//Q8:

var laterDate = new Date(2025, 9, 30); //date for last date of month
document.writeln("Later Date is: " + laterDate);
document.writeln(`<hr>`)

//Q9:
 // 1st Ramazan date (June 18, 2015)
    var ramadanStart = new Date("June 18, 2015");

    // today date
    var today = new Date('feb 1 ,2025');

    // Difference in milliseconds
    var diffMs = today.getTime() - ramadanStart.getTime();

    // Convert milliseconds in days
    var diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    document.writeln(diffDays + " The Days have passed since 1st Ramadan, 2015");
document.writeln(`<hr>`)

//Q10:

 // Reference Date (current)
    var referenceDate = new Date();

    // Beginning of 2015
    var start2015 = new Date("Jan 1, 2015");

    // Difference in milliseconds
    var diffMs = referenceDate.getTime() - start2015.getTime();

    // Convert to seconds
    var diffSeconds = Math.floor(diffMs / 1000);

    document.writeln("On reference date: " + referenceDate + "<br>");
    document.writeln(diffSeconds + " seconds have elapsed since beginning of 2015");
document.writeln(`<hr>`)

//Q11:

 // Current date and time
    var currentDate = new Date();
    document.writeln("Current Date & Time: " + currentDate + "<br><br>");

    // Extract hours
    var hours = currentDate.getHours();

    // Set date object one hour ahead
    currentDate.setHours(hours + 1);

    // Display updated date object
    document.writeln("Updated Date & Time (1 hour ahead): " + currentDate);
document.writeln(`<hr>`)
//Q12:

 // Current date
    var currentDate = new Date();
    alert("Current Date: " + currentDate);

    // Reset to 100 years back
    currentDate.setFullYear(currentDate.getFullYear() - 100);

    // Show updated date
    alert("Date 100 years back: " + currentDate);
document.writeln(`<hr>`)

//Q13:
// user age
    var age = +prompt("Please enter your age:");

    // Current year
    var currentYear = new Date().getFullYear();

    // Birthyear calculation
    var birthYear = currentYear - age;

    //  result
    document.writeln("Your age is: " + age + "<br>");
    document.writeln("Your birth year is: " + birthYear);
document.writeln(`<hr>`)

//Q14:
 // Input values
    var customerName = "Laiba Malik";
    var monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    var currentMonth = monthNames[new Date().getMonth()];

    var units = 200;            // units
    var chargesPerUnit = 16;    // charges per unit
    var lateSurcharge = 450;    // late payment surcharge

    // Calculations
    var netAmount = (units * chargesPerUnit).toFixed(2);
    var grossAmount = (parseFloat(netAmount) + lateSurcharge).toFixed(2);

    // Display bill
    document.writeln("<h2>K-Electric Bill</h2>");
    document.writeln("Customer Name: " + customerName + "<br>");
    document.writeln("Month: " + currentMonth + "<br>");
    document.writeln("Number of units: " + units + "<br>");
    document.writeln("Charges per unit: " + chargesPerUnit + "<br><br>");
    document.writeln("Net Amount Payable (within Due Date): " + netAmount + "<br>");
    document.writeln("Late Payment Surcharge: " + lateSurcharge.toFixed(2) + "<br>");
    document.writeln("Gross Amount Payable (after Due Date): " + grossAmount + "<br>");

document.writeln(`<hr>`)
document.writeln(`<hr>`)
document.writeln(`<hr>`)



