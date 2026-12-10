// dashboard.js
const profileName =
document.getElementById("profileName");

if(profileName){
    profileName.textContent =
    sessionStorage.getItem("username") || "Admin";
}

const ctx =
document.getElementById("fleetChart");

new Chart(ctx, {

    type:"bar",

    data:{
        labels:[
            "Vehicles",
            "Drivers",
            "Fuel",
            "Maintenance"
        ],

        datasets:[{
            label:"Fleet Statistics",

            data:[
                250,
                120,
                180,
                70
            ],

            backgroundColor:[
                "#081B3A",
                "#D4AF37",
                "#4CAF50",
                "#2196F3"
            ]
        }]
    },

    options:{
        responsive:true
    }

});