// Simulate real-time updates
setInterval(() => {
  const output = document.getElementById('Number of People in Enviornment:');
  const accuracy = document.getElementById('accuracy');

  // These values will later come from your backend
  output.textContent = "3";
  accuracy.textContent = "Accuracy: 92%";
}, 1000);

