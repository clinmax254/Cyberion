/* =========================================
   CYBERION — MAIN JAVASCRIPT
========================================= */

// 1. SUPABASE CONNECTION
const SUPABASE_URL = "https://safxhgqhxwscymoudans.supabase.co";

const SUPABASE_KEY = "sb_publishable_Ow-EA_qXKAPCzAOjauYQGQ_urNQgtk8";

let cyberionSupabase = null;

if (window.supabase) {
    cyberionSupabase = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );
} else {
    console.error("CYBERION: Supabase library could not be loaded.");
}


// 2. GENERAL PAGE ELEMENTS
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const recoveryForm = document.getElementById("recovery-form");

const authMessage = document.getElementById("auth-message");
const authHeading = document.getElementById("auth-heading");
const authDescription = document.getElementById("auth-description");


// 3. DISPLAY AUTHENTICATION MESSAGES
function showAuthMessage(message, type = "info") {
    if (!authMessage) return;

    authMessage.textContent = message;
    authMessage.hidden = false;

    if (type === "error") {
        authMessage.style.borderColor = "#ff4d6d";
        authMessage.style.color = "#ff8a9d";
    } else if (type === "success") {
        authMessage.style.borderColor = "#20c997";
        authMessage.style.color = "#72e0bd";
    } else {
        authMessage.style.borderColor = "";
        authMessage.style.color = "";
    }
}


function clearAuthMessage() {
    if (!authMessage) return;

    authMessage.textContent = "";
    authMessage.hidden = true;
    authMessage.style.borderColor = "";
    authMessage.style.color = "";
}


// 4. SWITCH BETWEEN LOGIN, REGISTER AND RECOVERY
function showAuthForm(formName) {
    const forms = [loginForm, registerForm, recoveryForm];

    forms.forEach(form => {
        if (form) form.hidden = true;
    });

    clearAuthMessage();

    if (formName === "login" && loginForm) {
        loginForm.hidden = false;

        if (authHeading) authHeading.textContent = "Welcome Back";
        if (authDescription) {
            authDescription.textContent =
                "Sign in to continue to your CYBERION account.";
        }
    }

    if (formName === "register" && registerForm) {
        registerForm.hidden = false;

        if (authHeading) authHeading.textContent = "Create Account";
        if (authDescription) {
            authDescription.textContent =
                "Join CYBERION and explore the future of technology.";
        }
    }

    if (formName === "recovery" && recoveryForm) {
        recoveryForm.hidden = false;

        if (authHeading) authHeading.textContent = "Reset Password";
        if (authDescription) {
            authDescription.textContent =
                "Enter your email address to receive a password reset link.";
        }
    }
}


// 5. AUTHENTICATION PAGE BUTTONS
const showRegisterButton =
    document.getElementById("show-register-button");

const showLoginButton =
    document.getElementById("show-login-button");

const forgotPasswordButton =
    document.getElementById("forgot-password-button");

const backToLoginButton =
    document.getElementById("back-to-login-button");

if (showRegisterButton) {
    showRegisterButton.addEventListener("click", () => {
        showAuthForm("register");
    });
}

if (showLoginButton) {
    showLoginButton.addEventListener("click", () => {
        showAuthForm("login");
    });
}

if (forgotPasswordButton) {
    forgotPasswordButton.addEventListener("click", () => {
        showAuthForm("recovery");
    });
}

if (backToLoginButton) {
    backToLoginButton.addEventListener("click", () => {
        showAuthForm("login");
    });
}


// 6. USER REGISTRATION
if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearAuthMessage();

        if (!cyberionSupabase) {
            showAuthMessage(
                "Connection error. Please refresh and try again.",
                "error"
            );
            return;
        }

        const fullName =
            document.getElementById("register-name").value.trim();

        const email =
            document.getElementById("register-email").value.trim();

        const password =
            document.getElementById("register-password").value;

        const confirmPassword =
            document.getElementById("confirm-password").value;

        if (!fullName || !email || !password || !confirmPassword) {
            showAuthMessage("Please complete all fields.", "error");
            return;
        }

        if (password.length < 8) {
            showAuthMessage(
                "Your password must contain at least 8 characters.",
                "error"
            );
            return;
        }

        if (password !== confirmPassword) {
            showAuthMessage("Your passwords do not match.", "error");
            return;
        }

        const button =
            document.getElementById("register-button");

        if (button) {
            button.disabled = true;
            button.textContent = "Creating Account...";
        }

        try {
            const { data, error } =
                await cyberionSupabase.auth.signUp({
                    email: email,
                    password: password,
                    options: {
                        data: {
                            full_name: fullName
                        }
                    }
                });

            if (error) throw error;

            if (data.session) {
                showAuthMessage(
                    "Your account has been created successfully. You can now continue.",
                    "success"
                );

                registerForm.reset();

                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1200);
            } else {
                showAuthMessage(
                    "Registration received! Please check your email for a confirmation link before signing in.",
                    "success"
                );

                registerForm.reset();
            }

        } catch (error) {
            showAuthMessage(error.message, "error");

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = "CREATE ACCOUNT";
            }
        }
    });
}


// 7. USER LOGIN
if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearAuthMessage();

        if (!cyberionSupabase) {
            showAuthMessage(
                "Connection error. Please refresh and try again.",
                "error"
            );
            return;
        }

        const email =
            document.getElementById("login-email").value.trim();

        const password =
            document.getElementById("login-password").value;

        const button =
            document.getElementById("login-button");

        if (button) {
            button.disabled = true;
            button.textContent = "Signing In...";
        }

        try {
            const { error } =
                await cyberionSupabase.auth.signInWithPassword({
                    email: email,
                    password: password
                });

            if (error) throw error;

            showAuthMessage(
                "Login successful! Opening your dashboard...",
                "success"
            );

            setTimeout(() => {
                window.location.href = "index.html";
            }, 800);

        } catch (error) {
            showAuthMessage(error.message, "error");

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = "LOGIN";
            }
        }
    });
}


// 8. PASSWORD RESET EMAIL
if (recoveryForm) {
    recoveryForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearAuthMessage();

        if (!cyberionSupabase) {
            showAuthMessage(
                "Connection error. Please refresh and try again.",
                "error"
            );
            return;
        }

        const email =
            document.getElementById("recovery-email").value.trim();

        const button =
            document.getElementById("recovery-button");

        if (button) {
            button.disabled = true;
            button.textContent = "Sending...";
        }

        try {
            const redirectUrl =
                window.location.href.split("?")[0].split("#")[0];

            const { error } =
                await cyberionSupabase.auth.resetPasswordForEmail(
                    email,
                    {
                        redirectTo: redirectUrl
                    }
                );

            if (error) throw error;

            showAuthMessage(
                "If an account exists for that email, a password reset link will be sent. Check your inbox.",
                "success"
            );

        } catch (error) {
            showAuthMessage(error.message, "error");

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = "SEND RESET LINK";
            }
        }
    });
}


// 9. MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 10. UPDATE HOMEPAGE FOR LOGGED-IN USERS
function updateHomepage(user) {
    const authenticated = Boolean(user);

    document.querySelectorAll("[data-auth-only]").forEach(element => {
        element.hidden = !authenticated;
    });

    document.querySelectorAll("[data-guest-only]").forEach(element => {
        element.hidden = authenticated;
    });

    const dashboard =
        document.getElementById("user-dashboard");

    if (dashboard) {
        dashboard.hidden = !authenticated;
    }

    const userEmail =
        document.getElementById("user-email");

    if (userEmail) {
        userEmail.textContent = user ? user.email : "";
    }
}


// 11. LOGOUT
const logoutButton =
    document.getElementById("logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
        if (!cyberionSupabase) return;

        logoutButton.disabled = true;
        logoutButton.textContent = "Signing Out...";

        const { error } = await cyberionSupabase.auth.signOut();

        if (error) {
            alert("Logout failed: " + error.message);
            logoutButton.disabled = false;
            logoutButton.textContent = "LOGOUT";
            return;
        }

        window.location.reload();
    });
}


// 12. CHECK EXISTING LOGIN SESSION
async function initializeAuthentication() {
    if (!cyberionSupabase) {
        updateHomepage(null);
        return;
    }

    const { data, error } =
        await cyberionSupabase.auth.getSession();

    if (error) {
        console.error("Session error:", error.message);
        updateHomepage(null);
        return;
    }

    updateHomepage(data.session?.user || null);

    cyberionSupabase.auth.onAuthStateChange(
        (event, session) => {
            updateHomepage(session?.user || null);

            if (event === "PASSWORD_RECOVERY") {
                const newPassword = window.prompt(
                    "Enter your new password (at least 8 characters):"
                );

                if (newPassword === null) return;

                if (newPassword.length < 8) {
                    alert("Your password must contain at least 8 characters.");
                    return;
                }

                cyberionSupabase.auth.updateUser({
                    password: newPassword
                }).then(({ error }) => {
                    if (error) {
                        alert("Password update failed: " + error.message);
                    } else {
                        alert("Your password has been updated. Please sign in.");
                        window.location.href = "login.html";
                    }
                });
            }
        }
    );
}


// 13. START CYBERION
initializeAuthentication();