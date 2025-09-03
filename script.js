// Contact form
const form=document.getElementById("contactForm");
if(form){
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const message=document.getElementById("message").value.trim();
    const status=document.getElementById("form-status");
    if(name&&email&&message){
      status.textContent="Message sent successfully!";
      status.style.color="green";
      form.reset();
    }else{
      status.textContent="Please fill all fields.";
      status.style.color="red";
    }
  });
}

// Dark/Light mode
const toggleBtn=document.getElementById("mode-toggle");
// Apply saved theme on load
const savedTheme=localStorage.getItem("theme");
if(savedTheme==="dark"){document.body.classList.add("dark");}
if(toggleBtn){
  toggleBtn.textContent=document.body.classList.contains("dark")?"☀️":"🌙";
  toggleBtn.addEventListener("click",()=>{
    const isDark=document.body.classList.toggle("dark");
    toggleBtn.textContent=isDark?"☀️":"🌙";
    localStorage.setItem("theme",isDark?"dark":"light");
  });
}

// Scroll animations
const faders=document.querySelectorAll(".fade-in");
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");}
  });
},{threshold:0.2});
faders.forEach(el=>observer.observe(el));
