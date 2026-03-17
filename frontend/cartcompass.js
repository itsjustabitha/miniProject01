// ================================================
// CART COMPASS - JAVASCRIPT
// Author: Tabitha Miller
// Purpose: Handles navigation, sign in logic,
// and user data storage for Cart Compass
// ================================================


// ========== NAVIGATION FUNCTIONS ==========

// This function runs when the user clicks Sign In from the dropdown
// It redirects them to the Sign In page
function goToSignIn() {
    window.location.href = "signin.html";
}

// ========== END NAVIGATION FUNCTIONS ==========


// ========== SIGN IN LOGIC ==========

// I created a hardcoded test account using a JSON object
// This simulates what a real database user record would look like
const testUser = {
    firstName: "Tabitha",
    email: "tabitha@email.com",
    password: "password123"
};

// Save the test account to localStorage when the page loads
// JSON.stringify converts the object into a string for storage
localStorage.setItem("user", JSON.stringify(testUser));

// This function runs when the user clicks the Sign In button
function signIn() {

    // Grab what the user typed into the form fields
    const enteredEmail = document.getElementById("email").value;
    const enteredPassword = document.getElementById("password").value;

    // Retrieve the saved user from localStorage
    // JSON.parse converts the string back into a usable JS object
    const savedUser = JSON.parse(localStorage.getItem("user"));

    // Check if email AND password match the saved user
    if (enteredEmail === savedUser.email && enteredPassword === savedUser.password) {

        // Login successful - show welcome message
        document.getElementById("welcomeMsg").classList.remove("d-none");
        document.getElementById("errorMsg").classList.add("d-none");

        // Redirect to home page after 2 seconds
        setTimeout(function() {
            window.location.href = "cartcompass.html";
        }, 2000);

    } else {

        // Login failed - show error message
        document.getElementById("errorMsg").classList.remove("d-none");
        document.getElementById("welcomeMsg").classList.add("d-none");
    }
}

// ========== END SIGN IN LOGIC ==========