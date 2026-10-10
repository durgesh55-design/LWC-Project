 export function Add(a, b){
    console.log(`Adding ${a} and ${b}`);
    return a + b;
}

export function Sub(a, b){
    console.log(`Subtracting ${b} from ${a}`);
    return a - b;
}

export function Mul(a, b){
    console.log(`Multiplying ${a} and ${b}`);
    return a * b;
}
export function Div(a, b){
    console.log(`Dividing ${a} by ${b}`);
    if(b === 0){
        console.error("Division by zero is not allowed.");
        return null;
    }   
    return a / b;
}