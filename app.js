// Simulate real-time updates
setInterval(() => {
  const output = document.getElementById('output');
  const accuracy = document.getElementById('accuracy');

  // These values will later come from your backend
  output.textContent = "They might be walking or flying idk";
  accuracy.textContent = "Accuracy: 100%";
}, 1000);

