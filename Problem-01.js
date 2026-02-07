function newPrice(currentPrice, discount ) {
    let typeCurrentPrice = typeof currentPrice;
    let typeDiscount = typeof discount;
    if((typeCurrentPrice !== "number" || typeDiscount !== "number") || (discount<0 || discount>100) ){
        return "Invalid";
    }
        let priceAfterDiscount = (currentPrice-((currentPrice*discount)/100)).toFixed(3);
        return priceAfterDiscount;
}

console.log(newPrice(1200,700));
console.log(newPrice(2000,15));
console.log(newPrice(1500,20));
console.log(newPrice(500, "5"));
console.log(newPrice(2000,17.17));
console.log(newPrice("1000", 10));
