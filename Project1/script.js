function greet(){
  alert("Hi Friend! Thanks for visiting my portfolio 😄");
}

function validate(){
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if(name=="" || email==""){
    alert("Please fill all fields");
    return false;
  }
  alert("Message Sent Successfully!");
  return true;
}

function openCard(card){
  let p = card.querySelector("p");
  p.style.display = (p.style.display==="block") ? "none" : "block";
}

document.getElementById("modeBtn").onclick = function(){
  document.body.classList.toggle("light");
  this.innerText = document.body.classList.contains("light")
  ? "🌙 Dark Mode"
  : "☀ Light Mode";
}
