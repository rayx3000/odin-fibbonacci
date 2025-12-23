function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 2] + result[i - 1]);
  }
  
  return n > 1 ? result : result.slice(0,1);
}

function fibsRec(n) {
  console.log("This was printed recursively");
  if (n <= 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  if (n === 2) {
    return [0, 1];
  }

  const arr = fibsRec(n - 1);
  return [...arr, arr[arr.length - 1] + arr[arr.length - 2]];
}

export { fibs, fibsRec };