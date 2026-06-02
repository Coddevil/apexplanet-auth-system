import {
    auth,
    signOut,
    onAuthStateChanged
}
from "./firebase.js";

/* USER SESSION */

onAuthStateChanged(auth,(user)=>{

    if(user){

        document.getElementById(
        "userName"
        ).innerText =
        user.displayName || "Commander";

        document.getElementById(
        "userEmail"
        ).innerText =
        user.email;

        if(user.photoURL){

            document.getElementById(
            "userPhoto"
            ).src =
            user.photoURL;
        }

    }else{

        window.location.href =
        "index.html";
    }

});

/* LOGOUT */

const logoutBtn =
document.getElementById(
"logoutBtn"
);

logoutBtn.addEventListener(
"click",
async()=>{

    await signOut(auth);

    alert("Logged Out Successfully");

    window.location.href =
    "index.html";
});
