// Get the button from the HTML page.
const checkButton = document.getElementById("checkBtn");

// Run this code when the user clicks the button.
checkButton.addEventListener("click", function () {
    // Read the student's name and the sample password.
    const studentName = document.getElementById("studentName").value;
    const password = document.getElementById("passwordInput").value;
    const resultMessage = document.getElementById("resultMessage");

    // Check whether either input is empty.
    if (studentName === "" || password === "") {
        resultMessage.textContent = "Please enter both your name and a password.";
        resultMessage.style.color = "red";
    }
    // Check whether the password has fewer than 8 characters.
    else if (password.length < 8) {
        resultMessage.textContent = "Weak Password: Use at least 8 characters.";
        resultMessage.style.color = "orange";
    }
    // A password with 8 or more characters passes this basic length check.
    else {
        resultMessage.textContent = "Strong Password! Good job, " + studentName + ".";
        resultMessage.style.color = "green";
    }
});
