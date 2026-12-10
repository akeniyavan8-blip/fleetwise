// support.js
const profileName =
document.getElementById("profileName");

if(profileName){
    profileName.textContent =
    sessionStorage.getItem("username") || "Customer";
}

document
.getElementById("supportForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
    document.getElementById("supportName").value.trim();

    const email =
    document.getElementById("supportEmail").value.trim();

    const subject =
    document.getElementById("supportSubject").value.trim();

    const message =
    document.getElementById("supportMessage").value.trim();

    if(name === "" || email === "" || subject === "" || message === ""){
        alert("Please fill in all fields before sending.");
        return;
    }

    // NOTE: this scaffold has no backend yet, so the ticket is only
    // stored locally as a placeholder. In production this should be
    // sent to a real support inbox or ticketing system.
    const tickets =
    JSON.parse(localStorage.getItem("supportTickets")) || [];

    tickets.push({
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString()
    });

    localStorage.setItem(
        "supportTickets",
        JSON.stringify(tickets)
    );

    document.getElementById("confirmMsg").classList.add("show");
    document.getElementById("supportForm").reset();
});
