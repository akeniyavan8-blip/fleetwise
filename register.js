// register.js
const password =
document.getElementById("password");

const strength =
document.getElementById("strength");

password.addEventListener("keyup", () => {

    let value = password.value;

    if(value.length < 6){
        strength.innerHTML =
        "Weak Password";
    }
    else if(value.length < 10){
        strength.innerHTML =
        "Medium Password";
    }
    else{
        strength.innerHTML =
        "Strong Password";
    }
});

document
.getElementById("registerForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const phone =
    document.getElementById("phone").value;

    const password =
    document.getElementById("password").value;

    const confirm =
    document.getElementById("confirm").value;

    if(
        name === "" ||
        email === "" ||
        phone === "" ||
        password === "" ||
        confirm === ""
    ){
        alert("Please fill all fields");
        return;
    }

    if(password !== confirm){
        alert("Passwords do not match");
        return;
    }

    const agreeTerms =
    document.getElementById("agreeTerms");

    if(!agreeTerms.checked){
        alert("You must accept the Terms & Conditions to register.");
        return;
    }

    // NOTE: In production this consent record (including the
    // termsVersion and timestamp) must be saved server-side against
    // the user's account, not only in localStorage, so acceptance
    // can be audited. localStorage is used here only because this
    // scaffold has no backend yet.
    const user = {
        name,
        email,
        phone,
        password,
        role: "customer",
        termsAccepted: true,
        termsVersion: "2026-07",
        termsAcceptedAt: new Date().toISOString()
    };

    localStorage.setItem(
        "fleetUser",
        JSON.stringify(user)
    );

    alert("Registration Successful");

    window.location =
    "customer-login.html";

});