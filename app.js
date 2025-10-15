// Simulate real-time updates
setInterval(() => {
  const output = document.getElementById('output');
  const accuracy = document.getElementById('accuracy');

  // These values will later come from your backend
  output.textContent = "Movement Detected: Walking";
  accuracy.textContent = "Accuracy: 92%";
}, 1000);
