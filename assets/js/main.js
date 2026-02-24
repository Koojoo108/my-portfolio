// Minimal JS to support nav toggle and demo admin functionality
function toggleMenu(){const el=document.getElementById('navLinks');if(!el) return;el.style.display = (el.style.display === 'block') ? 'none' : 'block'}
function handleSubmit(e){e.preventDefault();alert('Thanks — message sent (demo)')}
// expose admin opener
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.admin-link').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();openAdmin()})})
})
