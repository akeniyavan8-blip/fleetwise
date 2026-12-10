// fuel.js
const fuel =
document.getElementById("fuelChart");

new Chart(fuel, {

    type:"line",

    data:{
        labels:[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun"
        ],

        datasets:[{
            label:"Fuel Consumption",

            data:[
                900,
                1100,
                1000,
                1300,
                1200,
                1400
            ],

            borderColor:"#081B3A",
            backgroundColor:"#D4AF37",
            borderWidth:3
        }]
    },

    options:{
        responsive:true
    }
});