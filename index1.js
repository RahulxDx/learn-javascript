const TAX_RATE = 0.18;
const MAX_RATE = 0.5;

const customers = [
    { id: 1, name: "Rahul", principal: "250000", rate: 0.25, years: 3, active: true },
    { id: 2, name: "Anita", principal: 180000, rate: 0.32, years: 2, active: false },
    { id: 3, name: "John", principal: 300000, rate: 0.45, years: 4, active: true },
    { id: 4, name: "Sara", principal: null, rate: 0.28, years: 3, active: true }
];

console.log(calculateInterest(1000, 0.1, 2));

function calculateInterest(p, r, y) {
    return p * r * y;
}

function taxCalculator(taxRate) {
    return amount => amount + amount * taxRate;
}

const addTax = taxCalculator(TAX_RATE);

function processCustomers(list) {
    return list
        .filter(c => c.active)
        .map(c => {
            let principal = Number(c.principal ?? 0);

            if (c.rate > MAX_RATE) {
                throw new Error(`Invalid rate for ${c.name}`);
            }

            const interest = calculateInterest(
                principal,
                c.rate,
                c.years
            );

            return {
                name: c.name,
                interest,
                total: addTax(interest)
            };
        });
}

try {
    const output = processCustomers(customers);
    console.table(output);

    console.log(0 == "0");   
    console.log(0 === "0");  

} catch (err) {
    console.error(err.message);
}

if (true) {
    var leaked = "var is function scoped";
    let safe = "let is block scoped";
}

console.log(leaked);