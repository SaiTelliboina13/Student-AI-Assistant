const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const googleLoginButton = document.getElementById("googleLoginButton");


// =================================
// SHOW / HIDE PASSWORD
// =================================

togglePassword.addEventListener("click", () => {

    const show = passwordInput.type === "password";

    passwordInput.type = show ? "text" : "password";

    togglePassword.textContent =
        show ? "Hide" : "Show";

    togglePassword.setAttribute(
        "aria-label",
        show ? "Hide password" : "Show password"
    );

});


// =================================
// NORMAL EMAIL / PASSWORD LOGIN
// =================================

loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email =
        document.getElementById("email").value.trim();

    const password =
        passwordInput.value;


    try {

        const res = await fetch(
            "http://127.0.0.1:5000/api/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );


        const data =
            await res.json();


        if (!res.ok) {

            alert(
                data.error ||
                "Login failed."
            );

            return;
        }


        // Save logged-in user

        localStorage.setItem(
            "nexusUser",
            JSON.stringify(data.user)
        );


        // Open Nexus AI

        window.location.href =
            "index.html";


    } catch (err) {

        console.error(
            "LOGIN ERROR:",
            err
        );

        alert(
            "Server not running."
        );

    }

});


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
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({
                credential:
                    response.credential
            })
        }
    )

    .then(async (res) => {

        const data =
            await res.json();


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


        // Save Google user

        localStorage.setItem(
            "nexusUser",
            JSON.stringify(data.user)
        );


        // Go to Nexus AI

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