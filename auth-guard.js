// auth-guard.js
// Include on every protected page via:
// <script src="js/auth-guard.js" data-role="admin"></script>
// or data-role="customer". Redirects to the matching login page
// if the session role does not match, so a customer cannot reach
// admin pages (or vice versa) by typing the URL directly.

(function(){
    const thisScript =
    document.currentScript;

    const requiredRole =
    thisScript.dataset.role;

    const sessionRole =
    sessionStorage.getItem("role");

    if(sessionRole !== requiredRole){
        window.location =
        requiredRole === "admin"
        ? "admin-login.html"
        : "customer-login.html";
    }
})();

function fleetLogout(){
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("username");
    window.location = "index.html";
}
