const TAX_RATE = 0.18;

let interestRate = 0.3;
let principal = 250000;
let years = 3;

let customerName = "Rahul";
let isActive = true;

let interest = principal * interestRate * years;

let interestText = interest;
interestText = interestText.toString();

function getTotalAmount(interestValue) {
    return interestValue + (interestValue * TAX_RATE);
}

try {
    if (interestRate > 0.5) {
        throw new Error("Invalid interest rate");
    }

    const totalAmount = getTotalAmount(interest);

    console.log(customerName);
    console.log(interest);
    console.log(totalAmount);

} catch (err) {
    console.log(err.message);
}

interestRate = 0.25;