function yearlyTopUp(hours) {
    return hours * 20 * 52;
}

function reachesTarget(salary) {
    let total = salary+ yearlyTopUp(11);
    if (total >= 40000) {
        return "£" + total + " - target reached";
    }
    else {
        return "£" + total + " - short by £" + (40000 - total);
    }
}

console.log(yearlyTopUp(11));
console.log(reachesTarget(33548));
console.log(reachesTarget(26000));

let recipes = ["Prime Rib", "Stuffing", "Lasagne"];
for (let i=0; i < recipes.length; i++) {
    console.log((i+1) + ". " + recipes[i]);
}