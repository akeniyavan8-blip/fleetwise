// my-vehicles.js
const profileName =
document.getElementById("profileName");

if(profileName){
    profileName.textContent =
    sessionStorage.getItem("username") || "Customer";
}

// Stored under "myVehicles" (separate from the admin fleet-wide
// "vehicles" key) so each customer only ever sees their own list.
let vehicles =
JSON.parse(
localStorage.getItem("myVehicles")
) || [];

function displayVehicles(){

    let table =
    document.getElementById("vehicleTable");

    if(vehicles.length === 0){
        table.innerHTML =
        `<tr><td colspan="4" class="empty-state">
        You haven't added any vehicles yet.
        </td></tr>`;
        return;
    }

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
                Remove
                </button>
            </td>
        </tr>
        `;
    });

}

function addVehicle(){

    let number =
    document.getElementById("vehicleNo").value.trim();

    let type =
    document.getElementById("vehicleType").value.trim();

    if(number === "" || type === ""){
        alert("Please fill in both the vehicle number and type.");
        return;
    }

    vehicles.push({
        number,
        type
    });

    localStorage.setItem(
        "myVehicles",
        JSON.stringify(vehicles)
    );

    displayVehicles();

    document.getElementById("vehicleNo").value = "";
    document.getElementById("vehicleType").value = "";
}

function deleteVehicle(index){

    vehicles.splice(index,1);

    localStorage.setItem(
        "myVehicles",
        JSON.stringify(vehicles)
    );

    displayVehicles();
}

function searchVehicle(){

    let value =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("#vehicleTable tr");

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
