const status = document.querySelector(".hero-panel h3");

status.addEventListener("click", function () {
    if (status.textContent === "SECURE") {
        status.textContent = "ACTIVE";
    } else {
        status.textContent = "SECURE";
    }
});

// CYBERION LOGIN SYSTEM

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
console.log("CYBERION registration button clicked");
        const email = loginForm.querySelector(
            'input[type="email"]'
        ).value;

        alert("Welcome to CYBERION, " + email);
    });
}

// CYBERION AUTHENTICATION FORM SWITCHING

window.showRegister = function() {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "block";
};

window.showLogin = function() {
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";
};
// CYBERION REGISTRATION VALIDATION


const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        console.log("CYBERION registration button clicked");

        const inputs = registerForm.querySelectorAll("input");

        const fullName = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        try {
            const { data, error } = await cyberionSupabase.auth.signUp({
                email: email,
                password: password,
                options: {
                    data: {
                        full_name: fullName
                    }
                }
            });

            if (error) {
                alert("Registration failed: " + error.message);
                return;
            }

            alert("Registration successful! Please check your email to confirm your account.");

            registerForm.reset();

        } catch (error) {
            console.error("CYBERION registration error:", error);
            alert("Registration error: " + error.message);
        }
    });
}


       

function showLogin() {
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";
}
// CYBERION SUPABASE CONNECTION
const SUPABASE_URL = "https://safxhgqhxwscymoudans.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ow-EA_qXKAPCzAOjauYQGQ_urNQgtk8";

const cyberionSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("CYBERION Supabase connection initialized");
async function loginUser(event) {
    event.preventDefault();

    const inputs = document.querySelectorAll("#login-form input");

    const email = inputs[0].value.trim();
    const password = inputs[1].value;

    const { data, error } = await cyberionSupabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert("Login failed: " + error.message);
        return;
    }
document.getElementById("auth-section").style.display = "none";
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "none";

    document.getElementById("user-dashboard").style.display = "block";

    document.getElementById("user-email").textContent = data.user.email;

    alert("Welcome to CYBERION!");
}
    event.preventDefault();

    const inputs = document.querySelectorAll("#login-form input");

    const email = inputs[0].value.trim();
    const password = inputs[1].value;

    const { data, error } = await cyberionSupabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert("Login failed: " + error.message);
        return;
    }

    alert("Login successful! Welcome to CYBERION.");
}
async function logoutUser() {
    const { error } = await cyberionSupabase.auth.signOut();

    if (error) {
        alert("Logout failed: " + error.message);
        return;
    }

    document.getElementById("user-dashboard").style.display = "none";
    document.getElementById("login-form").style.display = "block";

    alert("You have logged out successfully.");
}