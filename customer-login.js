// customer-login.js
document
.getElementById("loginForm")
.addEventListener("submit",function(e){

    e.preventDefault();

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    if(email==="" || password===""){
        alert("Please fill all fields");
        return;
    }

    // NOTE: this scaffold has no backend yet, so credentials are
    // not verified against the registered user store. Replace this
    // block with a real authentication call before going live.
    sessionStorage.setItem("role", "customer");
    sessionStorage.setItem("username", email.split("@")[0]);

    window.location =
    "customer-dashboard.html";
});
