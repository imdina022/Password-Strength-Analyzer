function checkpassword() {

    let password = document.getElementById("password").value;
    let result = document.getElementById("result");
    let upper = /[A-Z]/.test(password);
    let lower = /[a-z]/.test(password);
    let number = /[0-9]/.test(password);
    let special = /[^A-Za-z0-9]/.test(password);
    let score = 0;
    if (password.length >= 8) score++;
    if (upper) score++;
    if (lower) score++;
    if (number) score++;
    if (special) score++;
    if (score <= 2) {
        result.innerHTML = "Weak Password";
    }
    else if (score <= 4) {
        result.innerHTML = "Medium Password";
    }
    else {
        result.innerHTML = "Strong Password";
    }

    result.innerHTML += "<br>Try adding numbers and special characters for better security.";
}