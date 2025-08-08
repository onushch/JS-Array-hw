function getPositiveNumbers(arr) {
  return arr.filter(num => num > 0);
}


console.log(getPositiveNumbers([-3, 5, 0, 8, -2]));

function getMinMax(arr) {
  return {
    min: Math.min(...arr),
    max: Math.max(...arr)
  };
}


console.log(getMinMax([5, 1, 8, -3, 10]));

function removeDuplicates(arr) {
  return [...new Set(arr)];
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

