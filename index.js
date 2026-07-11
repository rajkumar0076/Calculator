const display = document.getElementById('display');
console.log(display);

function appendToDisplay(input){
    display.value = display.value === "0" ? input : display.value + input;
}

function clearDisplay(){
    display.value="";
}

function calculate(){
    try{
        display.value=eval(display.value);//eval is a builtin func so it calculates the result //
    }
    catch(error){   
    display.value="Error";
}
}