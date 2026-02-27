function showAlert() {
    let v1 = document.getElementById("user").value;
    alert("You entered: " + v1);
}

function showConsole() {
    let v1 = document.getElementById("user").value;
    console.log("Value: " + v1);
}

function showOnPage() {
    let v1 = document.getElementById("user").value;
    document.getElementById("output").innerText = v1;
}
