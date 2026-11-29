let num1 = undefined;
let display1 = "0";
let num2 = undefined;
let display2 = "";
let operator = undefined;
let operator_flag = false;
let result = undefined;
let resultShowed = false;
let errorFlag = false;
let veryLargeResult = false;
let decimalFlag_Num1 = false;
let decimalFlag_Num2 = false;

// addition
function add(num_1,num_2){
    return num_1+num_2;
}
// subtraction
function sub(num1,num2){
    return num1-num2;
}
// multiply
function multiply(num1,num2){
    return num1*num2;
}
// division
function divide(num1,num2){
    if(num2===0){
        return "ERROR";
    } 
    else {
        return num1/num2;
    }
}
// operator function that calls the respective operator function
function operation(first,second,op){
    if(op==='+') result = add(first,second);
    else if(op==='-') result = sub(first,second);
    else if(op==='x') result = multiply(first,second);
    else if(op==='/') result = divide(first,second);
    // debug -- to check what result store when i perform calculation using very very small numbers
    // console.table(result,num1,num2);

    // if after any operation, the output became too large,the trim it, because only the display1 string is trimmed, not the actual number stored in num1,2 or result
    let temp = `${result}`;
    if(Math.abs(result)<=1 && Math.abs(result)>=0){
        result = +result.toFixed(8);
    }   
    else if(result!=="ERROR" && temp.length>4){
        result = +result.toFixed(4);  // to fixed take number as i/p and returns a string after limiting the number of digit after decimal, the number before decimal stays as it is.
// to fix only works on decimals, will not work on big numbers that don't have decimals, like 1988387185838, i need 'e' for them
    }
    else if(result==="ERROR") errorFlag = true;
    // if num2 is decimal and num1 is non decimal and after multiplication, the decimal result is assigned to num1 and it becomes decimal but it's decimal flag is still false, num2 will be marked as false  once the calculation is complete and if both num1 and num2 are decimal, after operation, num1 contains decimal value and it's decimal flag is still true while decimal flag for num2 will be marked as false
    !Number.isInteger(result)? decimalFlag_Num1 = true : decimalFlag_Num1 = false;
    // Number.isInteger(x) returns true if a number is true integer or if it can be written as integer like 2.00000000000, it returns false if x is decimal number or not a number, better than making result string and then checking for "." for decimal numbers, Number.isInteger() will handle very small numbers too 
}


// function to add exopnentiation to long numbers 
function formatNumber(num){
// if the absolute of number is bigger than 12 digits, then add exponent to string , limit decimal places to 5 digits only. if the absolute is less than 12, use it as it is
    // return (Math.abs(num)>1e11) ? num.toExponential(5) : String(num);
    if(Math.abs(num)>1e11){
        veryLargeResult = true;
        return num.toExponential(5);
    }
    else{
        return String(num);
    }
}


// -------- display -----------
let firstDisplay = document.querySelector("#current_number");
let secondDisplay = document.querySelector("#whole_operation");

// show 0 by default
firstDisplay.textContent = "0";

// function to update display 1 also update num1 
function updateDisplay1(){
    // clears the previous number that was shown on the display and then shows the new number
    firstDisplay.textContent = display1;
}

// funciton to update display 2 also update num2
function updateDisplay2(){
    if(num1!==undefined && !operator_flag){   // case 1- num1 entered and equal pressed
        display2 = `${formatNumber(num1)} =`;
    }
    else if(num1!==undefined && num2!==undefined && operator_flag){  // case 2 - num1,num2,operator all enetered, perform the operation and show me result
        display2 = `${formatNumber(num1)} ${operator} ${formatNumber(num2)} = `;
        display1 = `${formatNumber(result)}`;
        firstDisplay.textContent = display1;
        num2 = undefined;
        num1 = +result;
        result = undefined;
        operator = undefined;
        decimalFlag_Num2=false; // num1,2 are decimal or anyone of them is decimal, now the result is decimal too, result will be num1, num2 is undefined, make it's decimal flag as false, as 
        operator_flag = false;
    }
    else if(num1!==undefined && operator_flag){ // result is showed and now i clicked on anohter opertor to chain the operation using previous result
// this has to come after the second case because if i put this before case 2 then case 2 will never execute  
        display2 = `${formatNumber(num1)} ${operator} `;   // case 3 num1 entered, operator selected and num2 is being given in input
    }
    secondDisplay.textContent = display2;
}

// case 2 - when enter is pressed - show whole equation with "="
function enterPressed(){
    if(!errorFlag){
        // if the user enters the second number as 0 explicitely or if he doesn't even add any number, just use 0 as the number
        if(num1!==undefined && !operator_flag){  // num1 enter and then equals to
            // firstDisplay shows the number as it is
            updateDisplay2() // second display shows "num1 ="
            resultShowed = true; 
        } 
        else if(num1!==undefined && num2!==undefined && operator_flag){ 
        // num1 , num2, operator -- all entered and then equals to, complete the operation, give result
            operation(num1,num2,operator);
            updateDisplay2();
            resultShowed = true;
        }
    }
}

// function to remove last input digit
function removeLast(){
    if(!errorFlag){
        if(veryLargeResult){
            secondDisplay.textContent = "";
            display2 = "";
        }
        else{ 
        // remove nothing if the display1 is empty -- means there is no number entered and remove nothing 
        // when the operator is given but the second number is not mentioned yet
            if((display1==="0") || (operator_flag && num2===undefined)){}
            else if(display1.includes("e")){ 
// when 0.999999999135 - 1 , the output is very very small -> "-1e-8" -> avoid removing the scientific notation
                // do nothing.
            }
            else{  // num1 is not undefined OR operator flag is true and num 2 is not zero
                // change the display variable
                let len = display1.length;
                if(len>1){
                    if(display1 === "-0"){
                        display1="0";
                        (operator_flag)? num2=0 : num1=0;
                        updateDisplay1();
                    } 
                    // for negative numbers > -10 in num1
                    else if(num1<0 && len===2){  // negative single digit like : -5, when backspace clicked, should become 0 instead of removing 5 and leaving just "-"
                        display1="0";
                        num1=0;
                        updateDisplay1();
                    }
                    else if(num2<0 && len===2){   // for negative numbers > -10 in num2
                        display1 = "0";
                        num2=0;
                        updateDisplay1();
                    }
                    else{
                        // length of display1 string is more than 2, which means it can have a decimal so check for decimal at the end of the string 
                        if(display1.endsWith(".")){
                            if(operator_flag) decimalFlag_Num2 = false;
                            else decimalFlag_Num1 = false;
                        }
                        display1 = display1.slice(0,len-1);
                        updateDisplay1();
                        // update num 1 and num2 accordingly
                        if(operator_flag) num2 = +display1; 
                        else num1 = +display1;

                        console.log(`num1: ${num1},\nflag num1: ${decimalFlag_Num1} , \nnum2: ${num2}, \nflag num2: ${decimalFlag_Num2}`);
                    }
                }
                else if(len===1){ // for positive numbers <10
                    display1 = "0";
                    if(operator_flag) num2 = 0; 
                    else num1 = 0;
                    updateDisplay1();
                }
            }   
        }
    }
}

// function to clear everything
function clear(){
    num1 = undefined;
    num2 = undefined;
    operator = undefined;
    operator_flag = false;
    display1 = "0";
    display2 = "";
    result = undefined;
    updateDisplay1();
    secondDisplay.textContent = "";
    resultShowed=false;
    errorFlag = false;
    veryLargeResult = false;
    decimalFlag_Num1 = false;
    decimalFlag_Num2 = false;
}

// function to update numbers, both num1 AND num2
function updateNumbers(digit){
    // what happens if there is a negative sign before the number
        if(resultShowed || errorFlag){  
// if the result is showed and i press on any number but no operator before it - start a new operation
// if the previous calculation was an error and i press a number, clear everything & start new calculation
            clear();
            display1 = digit;
            num1 = +digit;
            updateDisplay1();
        }
        else if(!operator_flag){  // operator not selected, means input is for num1
            if(display1 === "0") display1 = ""; // remove zero otherwise it will get in front of number string
            display1 = display1 + digit;
            num1 = +display1;
            // function call to display the display1 value in the display1 as current number
            updateDisplay1()
        }
        else{
            // operator flag selected, means input is for num2, num2 will still be shown in display 1.
            if(num2===undefined){
                display1 = digit;
            }
            else{
                display1 = display1 + digit;
            }
            num2 = +display1;
            updateDisplay1();
        }
}

function updateOperator(op){
// if prev operation produced no error, only then proceed
    if(!errorFlag && num1!==undefined){
        // trying to enter negative number as num1 and add irresponsiveness to other operators being pressed before num1
        if(op==="*") op = "x"
        if(resultShowed){ // result dikhane k baad koi operator press kara to use the result as num1
            operator = op;
            operator_flag = true;
            updateDisplay2();
            resultShowed = false;
        }
        else if(num2===undefined){
            operator = op;
            operator_flag = true;
            updateDisplay2();
        }
// after entering num1,op,num2 when i press any operator again, perform the previous calculation, use its result as num1,then use currently pressed opertor , update display 2, emtpy display1, make it like middle of entering operands like operand 1 is gained from result,op is also given in input and now enter num2 then press enter or just press another operator to update things - if = pressed, show final result and update displays, if another operator pressed, repeat the previous actions
        else if(num1!==undefined && num2!==undefined && operator!==undefined){
        // perform operation based on operator
            operation(num1,num2,operator);
            num1 = result;
            num2 = undefined;
            result = undefined;
            decimalFlag_Num2=false;
            operator = op;
            updateDisplay2();
            firstDisplay.textContent = "";
        }
    }
}

// decimal function :
function addDecimal(){
    if(!decimalFlag_Num1 || !decimalFlag_Num2){
// choose ki decimal assign hoga to konse variable m assign hoga  
    // clear everything in case of error and if i press "." directly after the result has been showed.
        if(resultShowed || errorFlag){
            clear(); // previous decimal result is cleared
            display1 = "0.";
            num1 = +display1;
            decimalFlag_Num1 = true;
        }
        // if the number has not been entered and i pressed decimal
        else if(display1==="0" || display1===""){
            display1 = "0.";
            if((num1===undefined || num1===0) && !operator_flag){ // add !operator_flag so that it knows ki decimal first number m jayega ya second number m otherwise if i do 0+ "." pressed, then the decimal is assigned to num1 and num2 is taking without decimal, this "&& !operator_flag" prevents that behavior
                num1 = +display1;
                decimalFlag_Num1 = true;
            }
            else if(num2===undefined || num2===0){
                num2 = +display1;
                decimalFlag_Num2 = true;
            }
        }
        // num1 is entered or not entered.
        else if(num1 && operator === undefined && !decimalFlag_Num1){
            decimalFlag_Num1 = true;
            display1 = display1 + ".";
            num1 = +display1;
        }
        // num1 and operator are selected 
        else if(operator && !decimalFlag_Num2){
            if(num2===undefined){
                display1 = "0";
                updateDisplay1();
            }
            decimalFlag_Num2 = true;
            display1 = display1 + ".";
            num2 = +display1; 
        }
        updateDisplay1();
    } 
}

// select elements ------------------------------------------:
// -------- clear and backspace ------------
let clearrEverything = document.querySelector("#clear"); 
clearrEverything.addEventListener('click',clear);

let backspace = document.querySelector("#backspace");
backspace.addEventListener('click', removeLast);

//  ------ numbers ------------ store and attach eventlistener to all numbers in one go instead of manually adding event listener to all 10 numbers
let numberList = document.querySelectorAll(".number");
numberList.forEach((currNumber) =>{ 
    currNumber.addEventListener('click',()=>{
        updateNumbers(currNumber.textContent)
    });
});

// ----------- operators --------------- store and add event listener
let operatorList = document.querySelectorAll(".operator");
operatorList.forEach((currOperator)=>{
    currOperator.addEventListener('click', ()=>{
        updateOperator(currOperator.textContent)
    });
});

// add event listener to = button
let equalsTo = document.querySelector("#equals_to");
equalsTo.addEventListener('click',enterPressed);

// add event listener to decimal
let decimal = document.querySelector("#decimal");
decimal.addEventListener('click',addDecimal);

// add keyboard support :
document.addEventListener('keydown',(event)=>{
    let key = event.key;
    if(key==='Backspace'){
        removeLast();
    }
    else if(key==="Escape"){
        clear();
    }
    else if(key>="0" && key<="9"){
        updateNumbers(key);
    }
    else if(["*","/","+","-"].includes(key)){
        updateOperator(key);
    }
    else if(key==="Enter"){
        event.preventDefault();
        enterPressed();
    }
    else if(key==="."){
        addDecimal();
    }
});