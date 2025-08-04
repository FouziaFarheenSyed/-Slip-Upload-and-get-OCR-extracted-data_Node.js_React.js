function extractFields(ocrText) {
  // ...existing code...
  // Helper to compute amount
  function computeAmount(denom, beg, end) {
    const denomNum = Number(denom);
    const begNum = Number(beg);
    const endNum = Number(end);
    if (!isNaN(denomNum) && !isNaN(begNum) && !isNaN(endNum)) {
      return denomNum * (begNum - endNum);
    }
    return "";
  }
  // ...existing code for parsing cassettes...
  result.cassette2 = getCassetteInfo(lines, 2);
  result.cassette3 = getCassetteInfo(lines, 3);
  result.cassette4 = getCassetteInfo(lines, 4);
  // Calculate amounts for each cassette
  result.cassette2.amount = computeAmount(100, result.cassette2.beg, result.cassette2.end); // 100rs
  result.cassette3.amount = computeAmount(500, result.cassette3.beg, result.cassette3.end); // 500rs
  result.cassette4.amount = computeAmount(200, result.cassette4.beg, result.cassette4.end); // 200rs
  // Calculate total
  const amounts = [result.cassette2.amount, result.cassette3.amount, result.cassette4.amount];
  result.totalAmount = amounts.reduce((acc, val) => acc + (Number(val) || 0), 0);
  return result;
}