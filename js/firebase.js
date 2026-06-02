const firebaseConfig = {
apiKey: "AIzaSyAXy4ZNPg857Xfk1rvkyG7RucYo4aLWF-U",
authDomain: "apexplanet-auth-7f471.firebaseapp.com",
projectId: "apexplanet-auth-7f471",
storageBucket: "apexplanet-auth-7f471.firebasestorage.app",
messagingSenderId: "948513475769",
appId: "1:948513475769:web:09a7627d9838634ec25f68",
measurementId: "G-WXJ5NL6Q00"
};

// FIREBASE IMPORTS

import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getAuth,
GoogleAuthProvider,
signInWithPopup,
signOut,
signInWithEmailAndPassword,
createUserWithEmailAndPassword,
onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// INITIALIZE

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

// EXPORTS

export {
auth,
provider,
signInWithPopup,
signOut,
signInWithEmailAndPassword,
createUserWithEmailAndPassword,
onAuthStateChanged
};
