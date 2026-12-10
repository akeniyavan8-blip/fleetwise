// drivers.js
let drivers =
JSON.parse(
localStorage.getItem("drivers")
) || [];

function displayDrivers(){

    let table =
    document.getElementById("driverTable");

    table.innerHTML = "";

    drivers.forEach((driver,index)=>{

        table.innerHTML += `
        <tr>
            <td>${index+1}</td>
            <td>${driver.name}</td>
            <td>${driver.license}</td>
            <td>
                <button
                onclick="deleteDriver(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function addDriver(){

    let name =
    document.getElementById(
    "driverName").value;

    let license =
    document.getElementById(
    "license").value;

    if(name === "" || license === ""){
        alert("Fill all fields");
        return;
    }

    drivers.push({
        name,
        license
    });

    localStorage.setItem(
        "drivers",
        JSON.stringify(drivers)
    );

    displayDrivers();

    document.getElementById(
    "driverName").value = "";

    document.getElementById(
    "license").value = "";
}

function deleteDriver(index){

    drivers.splice(index,1);

    localStorage.setItem(
        "drivers",
        JSON.stringify(drivers)
    );

    displayDrivers();
}

displayDrivers();