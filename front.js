function CalculateTriangle() {
  const base = parseFloat(document.getElementById("base").value);
  const height = parseFloat(document.getElementById("height").value);

  if (isNaN(base) || isNaN(height)) {
    alert("Please enter valid numbers for both base and height.");
    document.getElementById("result").textContent = "Invalid input!";
    return;
  }

  const area = 1/2 * base * height;
  const message = `The area of the triangle is ${area.toFixed(2)}.`;

  // Show result on the page
  document.getElementById("result").textContent = message;

  // Alert the user
  alert(message);
}
