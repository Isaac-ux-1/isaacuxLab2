// Function to suggest clothing based on temperature and humidity
function clothingSuggestion(temperature, humidity) {
  if (temperature >= 25 && humidity >= 60) {
    return "Wear light, breathable clothing and stay hydrated.";
  } else if (temperature >= 15 && temperature < 25) {
    return "Wear comfortable, light layers.";
  } else {
    return "Wear warm clothing and a jacket.";
  }
}

// Tests
console.log("Test 1:", clothingSuggestion(30, 70));
console.log("Test 2:", clothingSuggestion(20, 40));
console.log("Test 3:", clothingSuggestion(5, 50));
