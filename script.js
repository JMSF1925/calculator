//Some variables of the project
let firstNumber = 0;
let secNumber;
let operator;
let operatorAuxilar;
let operatorColorAuxiliar;

//Some elements of the page
const digits = document.querySelectorAll(".normal");
const display = document.querySelector("input");
const comma = document.querySelector(".comma");
const deleteDigit = document.querySelector(".delete");
const clear = document.querySelector(".clean");
const percentage = document.querySelector(".percentage");
const changeSignal = document.querySelector("#change");
const operators = document.querySelectorAll(".operator");
const equal = document.querySelector("#equal");


//Logic to digit a number in the calculator
digits.forEach((digit) => {
    digit.addEventListener("click", () => {
        if(display.value === "0" || firstNumber === undefined)
        {
            display.value = digit.textContent;
            firstNumber = Number(display.value);
            clear.textContent = "C";
        }
        else
        {
            display.value += digit.textContent;
            firstNumber = Number(display.value);
            clear.textContent = "C";
        }
    });
});

//Logic to change the color of the digits
digits.forEach((digit) => {
    digit.addEventListener("mouseover", function(e){
        e.target.style.backgroundColor = "#6B6968";
    })
})

digits.forEach((digit) => {
    digit.addEventListener("mouseout", function(e){
        e.target.style.backgroundColor = "#474747";
    })
})

comma.addEventListener("click", () => {
    if(!display.value.includes("."))
    {
        display.value += comma.textContent;
        firstNumber = Number(display.value);
        console.log(firstNumber);
        clear.textContent = "C";
    }
});

comma.addEventListener("mouseover", function(e){
    e.target.style.backgroundColor = "#6B6968";
})

comma.addEventListener("mouseout", function(e){
    e.target.style.backgroundColor = "#474747";
})

deleteDigit.addEventListener("click", () => {
    if(display.value.length === 1)
    {
        display.value = "0";
        firstNumber = Number(display.value);
        clear.textContent = "AC";
    }
    else
    {
        let tempString = display.value.slice(0, -1);
        display.value = tempString;
        firstNumber = Number(display.value);
    }
});

deleteDigit.addEventListener("mouseover", function(e){
    e.target.style.backgroundColor = "#969493";
})

deleteDigit.addEventListener("mouseout", function(e){
    e.target.style.backgroundColor = "#7D7C7C";
})

clear.addEventListener("click", () => {
    if(display.value !== "0")
    {
        display.value = "0";
        firstNumber = Number(display.value);
        secNumber = undefined;
        operatorAuxilar = undefined;
        clear.textContent = "AC";
    }
});

clear.addEventListener("mouseover", function(e){
    e.target.style.backgroundColor = "#969493";
})

clear.addEventListener("mouseout", function(e){
    e.target.style.backgroundColor = "#7D7C7C";
})

//Logic of the operations

operators.forEach((operation) => {

    operation.addEventListener("click", () => {

        if(operatorAuxilar === undefined)
        {
            operatorColorAuxiliar = operation;
            operatorColorAuxiliar.style.backgroundColor = "white";
            operatorColorAuxiliar.style.color = "gray";
            operatorAuxilar = operation.textContent;
            secNumber = Number(display.value);
            firstNumber = undefined;
        }
        else if(operatorAuxilar === "/" && firstNumber === 0)
        {
            operatorColorAuxiliar.style.backgroundColor = "orange";
            operatorColorAuxiliar.style.color = "white";
            display.value = "ERROR";
            firstNumber = undefined;
            secNumber = undefined;
            operatorAuxilar = undefined;
            operatorColorAuxiliar = undefined;
            clear.textContent = "AC";
        }
        else if(operatorAuxilar !== undefined && firstNumber === undefined)
        {
            operatorColorAuxiliar.style.backgroundColor = "orange";
            operatorColorAuxiliar.style.color = "white";
            operatorAuxilar = operation.textContent;
            operatorColorAuxiliar = operation;
            operatorColorAuxiliar.style.backgroundColor = "white";
            operatorColorAuxiliar.style.color = "gray";
        }
        else if(operatorAuxilar !== undefined && firstNumber !== undefined)
        {

            operatorColorAuxiliar.style.backgroundColor = "orange";
            operatorColorAuxiliar.style.color = "white";

            tempNumber = operate(secNumber, operatorAuxilar, firstNumber);

            if(!Number.isInteger(tempNumber) && tempNumber.toString().length > 7)
            {
                display.value = tempNumber.toFixed(5);
            }
            else
            {
                display.value = tempNumber.toString();
            }
            secNumber = Number(display.value);
            firstNumber = undefined;
            operatorAuxilar = operation.textContent;
            operatorColorAuxiliar = operation;
            operatorColorAuxiliar.style.backgroundColor = "white";
            operatorColorAuxiliar.style.color = "gray";
        }
    });

    operation.addEventListener("mouseover", function(e){
        if(e.target.style.backgroundColor != "white" && e.target.style.color != "gray")
        {
            e.target.style.backgroundColor = "#F5AD3B";
        }
    });

    operation.addEventListener("mouseout", function(e){

        if(e.target.style.backgroundColor != "white" && e.target.style.color != "gray")
        {
            e.target.style.backgroundColor = "orange";
        }
    });
})

//Logic for equal

equal.addEventListener("click", () => {
    if(operatorAuxilar !== undefined)
    {
        if(operatorAuxilar === "/" && firstNumber === 0)
        {
            operatorColorAuxiliar.style.backgroundColor = "orange";
            operatorColorAuxiliar.style.color = "white";
            display.value = "ERROR";
            firstNumber = undefined;
            secNumber = undefined;
            operatorAuxilar = undefined;
            operatorColorAuxiliar = undefined;
            clear.textContent = "AC";
        }
        else if(operatorAuxilar !== undefined && firstNumber !== undefined)
        {

            operatorColorAuxiliar.style.backgroundColor = "orange";
            operatorColorAuxiliar.style.color = "white";

            tempNumber = operate(secNumber, operatorAuxilar, firstNumber);
        
            if(!Number.isInteger(tempNumber) && tempNumber.toString().length > 7)
            {
                display.value = tempNumber.toFixed(5);
            }
            else
            {
                display.value = tempNumber.toString();
            }

            secNumber = Number(display.value);
            firstNumber = undefined;
            operatorAuxilar = undefined;
            operatorColorAuxiliar = undefined;
        }
        
    }
});

equal.addEventListener("mousedown", function(e){
    e.target.style.backgroundColor = "white";
    e.target.style.color = "gray";
});

equal.addEventListener("mouseup", function(e){
    e.target.style.backgroundColor = "orange";
    e.target.style.color = "white";
});

equal.addEventListener("mouseover", function(e){
    e.target.style.backgroundColor = "#F5AD3B";
});

equal.addEventListener("mouseout", function(e){
    e.target.style.backgroundColor = "orange";
});

percentage.addEventListener("click", () => {
    if(display.value != "0")
    {
        let temporary = Number(display.value / 100);
        display.value = temporary.toString();
        firstNumber = Number(display.value);
        clear.textContent = "C";
    }
})

percentage.addEventListener("mouseover", function(e){
    e.target.style.backgroundColor = "#969493";
})

percentage.addEventListener("mouseout", function(e){
    e.target.style.backgroundColor = "#7D7C7C";
})

changeSignal.addEventListener("click", () => {
    if(display.value != "0" && display.value.charAt(0) != "-")
    {
        display.value = "-" + display.value;
        firstNumber = Number(display.value);
    }
    else if(display.value != "0" && display.value.charAt(0) == "-")
    {
        let tempDisplay = display.value.slice(1);
        display.value = tempDisplay;
        firstNumber = Number(display.value);
    }
})

changeSignal.addEventListener("mouseover", function(e){
    e.target.style.backgroundColor = "#6B6968";
})

changeSignal.addEventListener("mouseout", function(e){
    e.target.style.backgroundColor = "#474747";
})

function add(...values)
{
    let total = values.reduce((sum, current) => sum + current, 0);

    return total;
}

function subtract(firstValue, ...values)
{
    let total = values.reduce((solution, current) => solution - current, firstValue);

    return total;
}

function multiply(...values)
{
    let total = values.reduce((product, current) => product * current, 1);

    return total;
}

function divide(firstValue, ...values)
{
    let total = values.reduce((solution, current) => solution / current, firstValue);

    return total;
}

function operate(firstNum, operator, secNum)
{
    if(operator === "+")
    {
        return add(firstNum, secNum);
    }
    else if(operator === "-")
    {
        return subtract(firstNum, secNum);
    }
    else if(operator === "*" || operator === "x" )
    {
        return multiply(firstNum, secNum);
    }
    else if(operator === "/")
    {
        return divide(firstNum, secNum);
    }
}
