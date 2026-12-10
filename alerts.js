// alerts.js
function markRead(button){

    const card =
    button.parentElement.parentElement;

    card.classList.remove("unread");
    card.classList.add("read");

    button.innerText = "Read";
    button.disabled = true;
}

function deleteAlert(button){

    const card =
    button.parentElement.parentElement;

    card.remove();
}