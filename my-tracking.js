// my-tracking.js
const profileName =
document.getElementById("profileName");

if(profileName){
    profileName.textContent =
    sessionStorage.getItem("username") || "Customer";
}

let myVehicles =
JSON.parse(
localStorage.getItem("myVehicles")
) || [];

const sampleLocations =
["Chennai","Coimbatore","Madurai","Salem","Vellore","Trichy"];

// Build one tracking card per vehicle the customer has added.
// Falls back to a friendly empty state if they have none yet.
function renderCards(){

    const container =
    document.getElementById("trackingCards");

    if(myVehicles.length === 0){
        container.innerHTML =
        `<div class="card">
            <h3>No vehicles yet</h3>
            <p>Add a vehicle on the My Vehicles page to start tracking it here.</p>
        </div>`;
        return;
    }

    container.innerHTML =
    myVehicles.map((vehicle,index)=>`
        <div class="card">
            <h3>${vehicle.type}: ${vehicle.number}</h3>
            <p>Location: ${sampleLocations[index % sampleLocations.length]}</p>
            <p>Speed: <span id="speed${index}">${50 + index*5}</span> km/h</p>
            <span class="active-tag">Active</span>
        </div>
    `).join("");
}

function updateSpeeds(){
    myVehicles.forEach((vehicle,index)=>{

        const speedEl =
        document.getElementById(`speed${index}`);

        if(speedEl){
            speedEl.innerHTML =
            Math.floor(Math.random()*40)+40;
        }
    });
}

renderCards();
setInterval(updateSpeeds,3000);
