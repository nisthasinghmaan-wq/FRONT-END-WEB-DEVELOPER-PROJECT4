document.getElementById("registerForm").addEventListener("submit", async function(e){

e.preventDefault();

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let password = document.getElementById("password").value

let response = await fetch("/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email,password})
})

let data = await response.json()

alert(data.message)

})