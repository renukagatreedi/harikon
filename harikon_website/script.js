
// script.js - simple static contact behavior
function submitForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name||!email||!message) return alert('Please fill all fields.');
  // open user's email client with prefilled content (static demo)
  const subject = encodeURIComponent('Website inquiry from ' + name);
  const body = encodeURIComponent('Name: '+name + '\nEmail: '+email + '\n\n' + message);
  window.location.href = 'mailto:cmd@harikon.co.in?subject='+subject+'&body='+body;
}
