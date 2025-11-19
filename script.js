// Get references to HTML elements
const btn = document.getElementById('sayHelloBtn');
const status = document.getElementById('statusArea');

// Add a click event listener to the button
btn.addEventListener('click', function () {
  // Show an alert when clicked
  alert('Hello — great job learning HTML, CSS, and JavaScript!');

  // Update the status text dynamically
  const now = new Date();
  status.textContent = 'You clicked the button at ' + now.toLocaleTimeString();
});
