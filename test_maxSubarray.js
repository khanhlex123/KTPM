const maxSubarray = require("./maxSubarray");

const tests = [
  // --- Decision Table ---
  { name: "TC1_AllNegative", input: [-5, -2, -9], expected: -2 },
  { name: "TC2_AllPositive", input: [3, 4, 2], expected: 9 },
  { name: "TC3_Mix", input: [-2, 1, -3, 4, -1, 2, 1, -5, 4], expected: 6 },
  { name: "TC4_SingleElement", input: [7], expected: 7 },

  // --- Boundary Value Analysis ---
  { name: "BVA1", input: [-1000000], expected: -1000000 },
  { name: "BVA2", input: [1000000], expected: 1000000 },
  { name: "BVA3", input: [-1000000, -1000000], expected: -1000000 },
  { name: "BVA4", input: [1000000, 1000000], expected: 2000000 },
  { name: "BVA5_LongOnes", input: Array(100000).fill(1), expected: 100000 },
  { name: "BVA6_LongNegOnes", input: Array(100000).fill(-1), expected: -1 },
];

function runTests() {
  console.log("Running Maximum Subarray Test Cases...\n");
  for (const t of tests) {
    const result = maxSubarray(t.input);
    const status = result === t.expected ? "PASS ✅" : `FAIL ❌ (got ${result})`;
    console.log(`${t.name}: Expected=${t.expected}, Result=${result} -> ${status}`);
  }
}

runTests();
