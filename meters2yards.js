// Function to convert metres to yards
function metresToYards(metres) {
  return metres * 1.09361;
}

// Tests
console.log("Test 1:", metresToYards(0), "yards (expected 0)");
console.log("Test 2:", metresToYards(10), "yards (expected ~10.94)");
console.log("Test 3:", metresToYards(25), "yards (expected ~27.34)");
