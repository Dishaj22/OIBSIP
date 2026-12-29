
const userName = document.getElementById("userName");
const nameElement = document.getElementById("name");
const emailElement = document.getElementById("email");

const logoutBtn = document.getElementById("logoutBtn");
const dashboardMessage = document.getElementById("dashboardMessage");

// Get logged-in user details
async function loadUser() {
    try {
        const response = await fetch("/api/me");

        if (!response.ok) {
            window.location.href = "/";
            return;
        }

        const user = await response.json();

        userName.textContent = user.name;
        nameElement.textContent = user.name;
        emailElement.textContent = user.email;

    } catch (error) {
        dashboardMessage.textContent = "Unable to load user details.";
        dashboardMessage.className = "message error";
    }
}

// Logout user
logoutBtn.addEventListener("click", async () => {
    try {
        const response = await fetch("/api/logout", {
            method: "POST"
        });

        const data = await response.json();

        if (response.ok) {
            window.location.href = "/";
        } else {
            dashboardMessage.textContent = data.message;
            dashboardMessage.className = "message error";
        }

    } catch (error) {
        dashboardMessage.textContent = "Logout failed. Please try again.";
        dashboardMessage.className = "message error";
    }
});

// Load user when dashboard opens
loadUser();
