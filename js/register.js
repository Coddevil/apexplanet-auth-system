import {
    auth,
    provider,
    signInWithPopup,
    createUserWithEmailAndPassword
}
from "./firebase.js";

/* PASSWORD TOGGLE */

const togglePassword =
document.getElementById(
"toggleRegisterPassword"
);

const password =
document.getElementById(
"registerPassword"
);

togglePassword.addEventListener(
"click",
()=>{

    const type =
    password.getAttribute("type")
    === "password"
    ?
    "text"
    :
    "password";

    password.setAttribute(
    "type",
    type
    );

});

/* CONFIRM PASSWORD TOGGLE */

const toggleConfirmPassword =
document.getElementById(
"toggleConfirmPassword"
);

const confirmPass =
document.getElementById(
"confirmPassword"
);

toggleConfirmPassword.addEventListener(
"click",
()=>{

    const type =
    confirmPass.getAttribute("type")
    === "password"
    ?
    "text"
    :
    "password";

    confirmPass.setAttribute(
    "type",
    type
    );

    toggleConfirmPassword.innerHTML =
    type === "password"
    ?
    '<i class="fa-solid fa-eye"></i>'
    :
    '<i class="fa-solid fa-eye-slash"></i>';
});


/* PASSWORD STRENGTH */

const strengthFill =
document.getElementById(
"strengthFill"
);

const strengthText =
document.getElementById(
"strengthText"
);

password.addEventListener(
"input",
()=>{

    const value =
    password.value;

    let strength = 0;

    if(value.length >= 8)
    strength++;

    if(/[A-Z]/.test(value))
    strength++;

    if(/[0-9]/.test(value))
    strength++;

    if(/[!@#$%^&*]/.test(value))
    strength++;

    if(strength <= 1){

        strengthFill.style.width =
        "25%";

        strengthFill.style.background =
        "#ef4444";

        strengthText.innerText =
        "Weak Password";
    }

    else if(strength <= 3){

        strengthFill.style.width =
        "70%";

        strengthFill.style.background =
        "#f59e0b";

        strengthText.innerText =
        "Medium Password";
    }

    else{

        strengthFill.style.width =
        "100%";

        strengthFill.style.background =
        "#22c55e";

        strengthText.innerText =
        "Strong Password";
    }

});

/* PASSWORD MATCH */

const confirmPassword =
document.getElementById(
"confirmPassword"
);

const matchMessage =
document.getElementById(
"matchMessage"
);

confirmPassword.addEventListener(
"input",
()=>{

    if(confirmPassword.value
    === password.value){

        matchMessage.innerHTML =
        "Passwords Match ✅";

        matchMessage.style.color =
        "#22c55e";

    }else{

        matchMessage.innerHTML =
        "Passwords Do Not Match ❌";

        matchMessage.style.color =
        "#ef4444";
    }

});

/* REGISTER */

const registerForm =
document.getElementById(
"registerForm"
);

registerForm.addEventListener(
"submit",
async(e)=>{

    e.preventDefault();

    const email =
    document.getElementById(
    "registerEmail"
    ).value;

    const pass =
    password.value;

    try{

        await createUserWithEmailAndPassword(
            auth,
            email,
            pass
        );

        alert(
        "Account Created Successfully 🚀"
        );

        window.location.href =
        "dashboard.html";

    }catch(error){

        alert(error.message);
    }

});

/* GOOGLE REGISTER */

const googleRegister =
document.getElementById(
"googleRegister"
);

googleRegister.addEventListener(
"click",
async()=>{

    try{

        await signInWithPopup(
            auth,
            provider
        );

        alert(
        "Google Signup Successful 🚀"
        );

        window.location.href =
        "dashboard.html";

    }catch(error){

        alert(error.message);
    }

});
