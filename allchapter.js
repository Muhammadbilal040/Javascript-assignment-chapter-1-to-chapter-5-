// Chapter 1
function ch1(){
    alert("Welcome!");
    alert("Error!");
    alert("Happy Coding!");
    console.log("Chapter 1 Alerts Done");
}

// Chapter 2
function ch2(){
    var message = "Hello World";
    alert(message);
    document.getElementById("out2").innerHTML = message;
    console.log("Message:", message);
}

// Chapter 3
function ch3(){
    var age = 20;
    var birthYear = 2005;

    document.getElementById("out3").innerHTML =
        "Age: " + age + "<br>Birth Year: " + birthYear;

    console.log(age, birthYear);
}

// Chapter 4
function ch4(){
    document.getElementById("out4").innerHTML =
        "Legal: Bilal, 17 Years, $100 <br>Illegal: 123Bilal, Laghari";

    console.log("Variables explained");
}

// Chapter 5
function ch5(){
    var a = 10;
    var b = 5;
    var sum = a + b;

    document.getElementById("out5").innerHTML =
        "Sum: " + sum;

    console.log("Sum:", sum);
}