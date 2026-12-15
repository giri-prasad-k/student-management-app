const API_URL = "https://85hz64u9v2.execute-api.ap-south-1.amazonaws.com";

const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

// Register Student
studentForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const studentData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        course: document.getElementById("course").value
    };

    message.textContent = result.message || "Registration Successful!";
    message.className = "";

    try {

        const response = await fetch(`${API_URL}/students`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        message.textContent = result.message || "Registration Successful!";
        message.className = "success";

        studentForm.reset();

    } catch (error) {

        console.error("Error:", error);

        message.textContent = "Registration failed: " + error.message;
        message.className = "error";

    }

});
