// vehicles.js
let vehicles =
JSON.parse(
localStorage.getItem("vehicles")
) || [];

function displayVehicles(){

    let table =
    document.getElementById("vehicleTable");

    table.innerHTML = "";

    vehicles.forEach((vehicle,index)=>{

        table.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${vehicle.number}</td>
            <td>${vehicle.type}</td>
            <td>
                <button
                onclick="deleteVehicle(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });

}

function addVehicle(){

    let number =
    document.getElementById("vehicleNo").value;

    let type =
    document.getElementById("vehicleType").value;

    if(number === "" || type === ""){
        alert("Fill all fields");
        return;
    }

    vehicles.push({
        number,
        type
    });

    localStorage.setItem(
        "vehicles",
        JSON.stringify(vehicles)
    );

    displayVehicles();

    document.getElementById(
    "vehicleNo").value = "";

    document.getElementById(
    "vehicleType").value = "";
}

function deleteVehicle(index){

    vehicles.splice(index,1);

    localStorage.setItem(
        "vehicles",
        JSON.stringify(vehicles)
    );

    displayVehicles();
}

function searchVehicle(){

    let value =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("tbody tr");

    rows.forEach(row=>{

        let text =
        row.innerText.toLowerCase();

        row.style.display =
        text.includes(value)
        ? ""
        : "none";

    });
}

displayVehicles();