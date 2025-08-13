const prompt = require("prompt-sync")();

// calculator

function getNumber(numberString){
    while (true) {
    const number = parseFloat(prompt('enter the number ' + numberString + " : "))
    if(isNaN(number)){
        console.log('invalid number try again.')
        continue
    }
    else{
        return number
    }
    
}
}

let number1 = getNumber('1')
let number2 = getNumber('2')

    


//here avoid to have string function so we type casted it

const sign =prompt('enter the sign ')

let result
switch(sign){

    case "+":
        result = number1 + number2  
       
        break;
    
    case "-":
        result = number1 - number2
        
        break;

    case "/":
        result = number1 / number2
        valid = false
        console.log('zero divison error')
        
        break;
    
    case "*":
        result = number1 * number2
       
        break;

    case "%":
        result = number1 % number2
       
        break;

    default:
        console.log('invalid we are working on it')
        
}

 if (result !== undefined) {
    console.log(result);

}










//  let i = 0
 
//  while (i < 10) {
//     console.log(i)

//continue will skip what we have atm ill go the the top of the condition

//break will break the current loop 
//     i++
//  }

// /*
// --FUNCTIONS

// function getNumber(varibles or paramenters of fun