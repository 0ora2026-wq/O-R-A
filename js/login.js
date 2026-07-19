import {
    auth,
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "./firebase.js";

// لو الأدمن مسجل دخول بالفعل
onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.href = "dashboard.html";
    }
});

window.login = async function () {

    const email = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    msg.innerText = "";

    if (!email || !password) {
        msg.innerText = "من فضلك أدخل البريد الإلكتروني وكلمة المرور";
        return;
    }

    try {

        await signInWithEmailAndPassword(auth, email, password);

        localStorage.setItem("ora_admin", "true");

        window.location.href = "dashboard.html";

    } catch (error) {

        msg.innerText = "البريد الإلكتروني أو كلمة المرور غير صحيحة";

        console.error(error);

    }

};