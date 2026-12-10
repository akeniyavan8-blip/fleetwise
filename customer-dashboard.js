// customer-dashboard.js
const profileName =
document.getElementById("profileName");

if(profileName){
    profileName.textContent =
    sessionStorage.getItem("username") || "Customer";
}

// Reflect the vehicles the customer has actually added on the
// My Vehicles page, instead of a hardcoded placeholder number.
const myVehicles =
JSON.parse(localStorage.getItem("myVehicles")) || [];

const vehicleCountEl =
document.getElementById("vehicleCount");

if(vehicleCountEl){
    vehicleCountEl.textContent = myVehicles.length;
}

const ctx =
document.getElementById("myFleetChart");

new Chart(ctx, {

    type:"bar",

    data:{
        labels:[
            "My Vehicles",
            "Active Trips",
            "Maintenance Due",
            "Alerts"
        ],

        datasets:[{
            label:"My Fleet Overview",

            data:[
                myVehicles.length,
                1,
                2,
                1
            ],

            backgroundColor:[
                "#0f3d38",
                "#2AB3A6",
                "#4CAF50",
                "#D4AF37"
            ]
        }]
    },

    options:{
        responsive:true
    }

});
