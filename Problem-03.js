function finalScore(omr) {
  let sumOfMcq = 0;
  let values = Object.values(omr);
  for (let i = 0; i < values.length; i++) {
    sumOfMcq += values[i];
  }
  if (sumOfMcq !== 100 || typeof omr !== 'object' || Array.isArray(omr)) {
    return "Invalid";
  } 
  
  else {
    let rightScore = 0;
    let wrongScore = 0;
    let totalScore = 0;
    // let scoreValues = Object.values(omr);
    rightScore = omr.right;
    wrongScore = omr.wrong / 2;
    totalScore = rightScore - wrongScore;

    return Math.round(totalScore);
  }
}

let omr = { right: 67, wrong: 23, skip: 10 };
console.log(finalScore(omr));
