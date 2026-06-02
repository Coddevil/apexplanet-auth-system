import {
auth,
provider,
signInWithPopup,
signInWithEmailAndPassword,
onAuthStateChanged
}
from "./firebase.js";

/* PASSWORD TOGGLE */

const togglePassword =
document.getElementById("togglePassword");

const password =
document.getElementById("password");

togglePassword.addEventListener("click",()=>{

    const type =
password.getAttribute("type") === "password"
? "text"
: "password";

password.setAttribute("type",type);

togglePassword.innerHTML =
type === "password"
?
'<i class="fa-solid fa-eye"></i>'
:
'<i class="fa-solid fa-eye-slash"></i>';

});

/* EMAIL LOGIN */

const loginForm =
document.getElementById("loginForm");

loginForm.addEventListener("submit",
async(e)=>{


e.preventDefault();

const email =
document.getElementById("email").value;

const pass =
document.getElementById("password").value;

try{

    await signInWithEmailAndPassword(
        auth,
        email,
        pass
    );

    alert("Login Successful 🚀");

    window.location.href =
    "dashboard.html";

}catch(error){

    alert(error.message);
}

});

/* GOOGLE LOGIN */

const googleLogin =
document.getElementById("googleLogin");

googleLogin.addEventListener("click",
async()=>{

try{

    await signInWithPopup(
        auth,
        provider
    );

    alert("Google Login Successful 🚀");

    window.location.href =
    "dashboard.html";

}catch(error){

    alert(error.message);
}

});

/* SESSION CHECK */

onAuthStateChanged(auth,(user)=>{

if(user){

    console.log("Logged In:",
    user.email);
}

});
