// analytics.js
new Chart(
document.getElementById("vehicleChart"),

{
    type:"pie",

    data:{
        labels:[
            "Active",
            "Maintenance",
            "Idle"
        ],

        datasets:[{
            data:[180,40,30],

            backgroundColor:[
                "#081B3A",
                "#D4AF37",
                "#4CAF50"
            ]
        }]
    }
});

new Chart(
document.getElementById("performanceChart"),

{
    type:"bar",

    data:{
        labels:[
            "Vehicles",
            "Drivers",
            "Fuel",
            "Services"
        ],

        datasets:[{
            label:"Statistics",

            data:[
                250,
                120,
                95,
                80
            ],

            backgroundColor:"#081B3A"
        }]
    }
});

document
.getElementById("downloadBtn")
.addEventListener("click",()=>{

    alert(
    "Fleet Report Downloaded Successfully!"
    );

});