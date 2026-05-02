function validateForm() {
    let email = document.getElementById("email").value;
    if (email === "") {
        alert("Please enter your email!");
        return false;
    }
    alert("Inquiry sent successfully!");
    return true;
}