const signupForm = document.getElementById("signupForm");

const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const togglePassword = document.getElementById("togglePassword");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

const passwordStrength = document.getElementById("passwordStrength");
const strengthText = document.getElementById("strengthText");

const passwordMatch = document.getElementById("passwordMatch");
const signupButton = document.getElementById("signupButton");

const googleLoginButton = document.getElementById("googleLoginButton");


// =================================
// SHOW / HIDE PASSWORD
// =================================

function setupPasswordToggle(input, button) {

    button.addEventListener("click", () => {

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";

        button.textContent = isPassword ? "Hide" : "Show";

        button.setAttribute(
            "aria-label",
            isPassword
                ? "Hide password"
                : "Show password"
        );

    });

}

setupPasswordToggle(
    passwordInput,
    togglePassword
);

setupPasswordToggle(
    confirmPasswordInput,
    toggleConfirmPassword
);


// =================================
// PASSWORD STRENGTH
// =================================

function checkPasswordStrength(password) {

    passwordStrength.className = "password-strength";

    if (!password) {

        strengthText.textContent =
            "Use 8+ characters";

        return;
    }

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[0-9!@#$%^&*]/.test(password)) {
        score++;
    }


    if (score === 1) {

        passwordStrength.classList.add("weak");

        strengthText.textContent =
            "Weak password";

    }

    else if (score === 2) {

        passwordStrength.classList.add("medium");

        strengthText.textContent =
            "Fair password";

    }

    else if (score === 3) {

        passwordStrength.classList.add("good");

        strengthText.textContent =
            "Good password";

    }

    else {

        passwordStrength.classList.add("strong");

        strengthText.textContent =
            "Strong password";

    }

}


passwordInput.addEventListener(
    "input",
    () => {

        checkPasswordStrength(
            passwordInput.value
        );

        checkPasswordMatch();

    }
);


// =================================
// PASSWORD MATCH
// =================================

function checkPasswordMatch() {

    const password =
        passwordInput.value;

    const confirmPassword =
        confirmPasswordInput.value;

    passwordMatch.className =
        "password-match";


    if (!confirmPassword) {

        passwordMatch.textContent = "";

        return false;

    }


    if (password === confirmPassword) {

        passwordMatch.classList.add("match");

        passwordMatch.textContent =
            "Passwords match ✓";

        return true;

    }


    passwordMatch.classList.add("no-match");

    passwordMatch.textContent =
        "Passwords do not match";

    return false;

}


confirmPasswordInput.addEventListener(
    "input",
    checkPasswordMatch
);


// =================================
// NORMAL SIGNUP
// =================================

signupForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        const fullName =
            document.getElementById(
                "fullName"
            ).value.trim();


        const email =
            document.getElementById(
                "email"
            ).value.trim();


        const password =
            passwordInput.value;


        const confirmPassword =
            confirmPasswordInput.value;


        const terms =
            document.getElementById(
                "terms"
            ).checked;


        // Check passwords

        if (password !== confirmPassword) {

            passwordMatch.classList.add(
                "no-match"
            );

            passwordMatch.textContent =
                "Passwords do not match";

            return;

        }


        // Check password length

        if (password.length < 8) {

            alert(
                "Password must be at least 8 characters."
            );

            return;

        }


        // Check terms

        if (!terms) {

            alert(
                "Please agree to the Terms of Service."
            );

            return;

        }


        try {

            signupButton.disabled = true;

            signupButton.textContent =
                "Creating account...";


            const response = await fetch(
                "http://127.0.0.1:5000/api/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        name: fullName,
                        email: email,
                        password: password
                    })
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                alert(
                    data.error ||
                    "Could not create account."
                );

                return;

            }


            alert(
                "Account created successfully!"
            );


            window.location.href =
                "login.html";


        }

        catch (error) {

            console.error(
                "SIGNUP ERROR:",
                error
            );

            alert(
                "Server not running."
            );

        }

        finally {

            signupButton.disabled = false;

            signupButton.textContent =
                "Create account";

        }

    }
);


// =================================
// GOOGLE SIGN-IN
// =================================

function handleGoogleCredential(response) {

    console.log(
        "Google credential received."
    );


    fetch(
        "http://127.0.0.1:5000/api/google-login",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                credential: response.credential
            })
        }
    )

    .then(async (res) => {

        const data = await res.json();

        if (!res.ok) {

            throw new Error(
                data.error ||
                "Google login failed."
            );

        }

        return data;

    })

    .then((data) => {

        console.log(
            "Google login successful:",
            data.user
        );


        // Save the logged-in user

        localStorage.setItem(
            "nexusUser",
            JSON.stringify(data.user)
        );


        // Send the user to Nexus AI

        window.location.href =
            "index.html";

    })

    .catch((error) => {

        console.error(
            "GOOGLE LOGIN ERROR:",
            error
        );

        alert(
            error.message ||
            "Google login failed."
        );

    });

}


// =================================
// INITIALIZE GOOGLE
// =================================

window.addEventListener(
    "load",
    () => {

        if (
            typeof google === "undefined" ||
            !google.accounts ||
            !google.accounts.id
        ) {

            console.error(
                "Google Identity Services did not load."
            );

            return;

        }


        google.accounts.id.initialize({

            client_id:
                "821922914955-ehdkdtoqm69h3jukk06g1ndnhsieb15d.apps.googleusercontent.com",

            callback:
                handleGoogleCredential

        });


        // Google creates the actual button

        google.accounts.id.renderButton(

            googleLoginButton,

            {
                theme: "filled_black",

                size: "large",

                width: 360,

                text: "continue_with",

                shape: "rectangular"
            }

        );

    }
);