function maxSubarray(arr) {
  let currentMax = arr[0];
  let globalMax = arr[0];

  for (let i = 1; i < arr.length; i++) {
    currentMax = Math.max(arr[i], currentMax + arr[i]);
    globalMax = Math.max(globalMax, currentMax);
  }

  return globalMax;
}

module.exports = maxSubarray;
