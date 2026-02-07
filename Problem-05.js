function  analyzeText(str) {
    if(typeof str !== "string"){
        return "Invalid";
    }
    let sp = str.split(" ");
    let count = 0;
    let longwords = "";
    for(let i of sp){
       if(i.length>count){
        longwords = i;
        count = i.length;
       } 
    }  
    let token = sp.join("").length; 
    if(longwords.length === 0 || token === 0){
        return "Invalid"
    }
    return {
        longwords,
        token,
    };
}
console.log(analyzeText("I am a little honest person"));
console.log(analyzeText("Hello world"));
console.log(analyzeText("Keep coding keep shining"));
console.log(analyzeText(12345));
console.log(analyzeText(""));
