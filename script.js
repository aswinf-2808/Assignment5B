function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();


    let message = document.getElementById("message");

    try {

        if (name === "" || email === "" || password === "") {
            throw "All fields are required!";
        }

        let namePattern = /^[A-Za-z ]+$/;

        if (!namePattern.test(name)) {
            throw "Invalid Name! Only letters allowed.";
        }
        let emailPattern = /^[a-z0-9]+@gmail\.com$/;

        if (!emailPattern.test(email)) {
            throw "Invalid Email Format!";
        }

        let passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (!passwordPattern.test(password)) {
            throw "Password must contain 8 characters, uppercase, lowercase and number.";
        }

        message.innerHTML = "Registration Successful!";
        message.className = "success";

    }

    catch(error) {

        // Error message display
        message.innerHTML = error;
        message.className = "error";
    }
}