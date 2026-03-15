const loginTab = document.getElementById("loginTab")
const registerTab = document.getElementById("registerTab")

const loginForm = document.getElementById("loginForm")
const registerForm = document.getElementById("registerForm")

/* TAB SWITCH */

loginTab.onclick = () => {

loginTab.classList.add("active")
registerTab.classList.remove("active")

loginForm.classList.remove("hidden")
registerForm.classList.add("hidden")

}

registerTab.onclick = () => {

registerTab.classList.add("active")
loginTab.classList.remove("active")

registerForm.classList.remove("hidden")
loginForm.classList.add("hidden")

}

/* PASSWORD TOGGLE */

document.querySelectorAll(".togglePassword").forEach(icon => {

icon.addEventListener("click", function(){

const target = document.getElementById(this.dataset.target)

if(target.type === "password"){

target.type = "text"
this.classList.replace("fa-eye","fa-eye-slash")

}else{

target.type = "password"
this.classList.replace("fa-eye-slash","fa-eye")

}

})

})

/* DARK MODE */

const toggle = document.getElementById("themeToggle")

toggle.onclick = () => {

document.body.classList.toggle("dark")

localStorage.setItem("theme",
document.body.classList.contains("dark") ? "dark":"light")

}

/* LOAD SAVED THEME */

if(localStorage.getItem("theme") === "dark"){

document.body.classList.add("dark")

}

/* REGISTER */

registerForm.addEventListener("submit",function(e){

e.preventDefault()

const name = document.getElementById("registerName").value
const email = document.getElementById("registerEmail").value
const password = document.getElementById("registerPassword").value

let users = JSON.parse(localStorage.getItem("users")) || []

const userExists = users.find(user => user.email === email)

if(userExists){

document.getElementById("registerMessage").innerText="User already exists"
return

}

users.push({name,email,password})

localStorage.setItem("users",JSON.stringify(users))

document.getElementById("registerMessage").innerText="Registration successful!"

registerForm.reset()

})

/* LOGIN */

loginForm.addEventListener("submit",function(e){

e.preventDefault()

const email = document.getElementById("loginEmail").value
const password = document.getElementById("loginPassword").value

let users = JSON.parse(localStorage.getItem("users")) || []

const validUser = users.find(
user => user.email === email && user.password === password
)

if(!validUser){

document.getElementById("loginMessage").innerText="Invalid login"
return

}

localStorage.setItem("loggedUser",JSON.stringify(validUser))

window.location.href="dashboard.html"

})