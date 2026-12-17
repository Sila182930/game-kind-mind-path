import { register } from "../core/gameApi.js";

export function render(container) {
    container.innerHTML = `
        <main class="login-screen">
            <img class="login-background" src="assets/images/01_start/01.jpg" alt="">
            <div class="login-shade" aria-hidden="true"></div>
            <div class="login-frame" aria-hidden="true"></div>

            <header class="login-brand">
                <p class="login-kicker">CHRONICLES OF THE FIRST LIGHT</p>
                <h1>KIND MIND PATH</h1>
            </header>

            <section class="login-card register-card" aria-labelledby="registerTitle">
                <span class="card-corner card-corner-top-left" aria-hidden="true"></span>
                <span class="card-corner card-corner-top-right" aria-hidden="true"></span>
                <span class="card-corner card-corner-bottom-left" aria-hidden="true"></span>
                <span class="card-corner card-corner-bottom-right" aria-hidden="true"></span>

                <h2 id="registerTitle">CREATE YOUR ACCOUNT</h2>
                <p class="login-subtitle">Start your adventure with your student ID.</p>

                <form class="login-form register-form" id="registerForm">
                    <label for="fullName">Full Name</label>
                    <div class="login-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20 21v-2a7 7 0 0 0-14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
                        </svg>
                        <input id="fullName" name="fullName" type="text" placeholder="Enter your first and last name." autocomplete="name" required>
                    </div>

                    <label for="registerStudentId">Student ID</label>
                    <div class="login-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20 21v-2a7 7 0 0 0-14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
                        </svg>
                        <input id="registerStudentId" name="studentId" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="Enter your student ID." autocomplete="username" required>
                    </div>

                    <label for="registerPassword">Password</label>
                    <div class="login-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="5" y="10" width="14" height="11" rx="1.5" />
                            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                        </svg>
                        <input id="registerPassword" name="password" type="password" placeholder="Create your password." autocomplete="new-password" required>
                        <button class="password-toggle" id="registerPasswordToggle" type="button" aria-label="Show password" aria-pressed="false">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                <circle cx="12" cy="12" r="2.5" />
                            </svg>
                        </button>
                    </div>
                    <small class="register-password-note">Use English letters with uppercase, lowercase, and numbers.</small>

                    <label for="confirmPassword">Confirm Password</label>
                    <div class="login-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="5" y="10" width="14" height="11" rx="1.5" />
                            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                        </svg>
                        <input id="confirmPassword" name="confirmPassword" type="password" placeholder="Confirm your password." autocomplete="new-password" required>
                        <button class="password-toggle" id="confirmPasswordToggle" type="button" aria-label="Show password" aria-pressed="false">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                <circle cx="12" cy="12" r="2.5" />
                            </svg>
                        </button>
                    </div>

                    <p class="login-message" id="registerMessage" role="status" aria-live="polite"></p>
                    <button class="login-submit" type="submit">
                        <span>SIGN UP</span>
                    </button>
                </form>

                <p class="signup-prompt">Already have an account? <a href="#00-login">Log In</a></p>
                <p class="terms-copy">By continuing, you agree to our<br><span>Terms &amp; Privacy Policy</span></p>
            </section>
        </main>
    `;

    const form = container.querySelector("#registerForm");
    const studentId = container.querySelector("#registerStudentId");
    const password = container.querySelector("#registerPassword");
    const confirmation = container.querySelector("#confirmPassword");
    const registerMessage = container.querySelector("#registerMessage");

    studentId.addEventListener("input", () => {
        studentId.value = studentId.value.replace(/\D/g, "");
    });

    function connectPasswordToggle(input, toggle) {
        toggle.addEventListener("click", () => {
            const isVisible = input.type === "text";
            input.type = isVisible ? "password" : "text";
            toggle.setAttribute("aria-pressed", String(!isVisible));
            toggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
        });
    }

    connectPasswordToggle(password, container.querySelector("#registerPasswordToggle"));
    connectPasswordToggle(confirmation, container.querySelector("#confirmPasswordToggle"));

    function clearPasswordMismatch() {
        confirmation.setCustomValidity("");
    }

    password.addEventListener("input", clearPasswordMismatch);
    confirmation.addEventListener("input", clearPasswordMismatch);

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (password.value !== confirmation.value) {
            confirmation.setCustomValidity("Passwords do not match.");
            confirmation.reportValidity();
            return;
        }

        const submitButton = form.querySelector('[type="submit"]');
        submitButton.disabled = true;
        registerMessage.textContent = "Creating account...";

        try {
            await register(studentId.value, form.elements.fullName.value.trim(), password.value);
            form.reset();
            registerMessage.textContent = "Account created. You can now log in.";
        } catch (error) {
            registerMessage.textContent = error instanceof TypeError
                ? "Unable to reach the registration API. Check the Apps Script URL, deployment access, and CORS."
                : error.message;
        } finally {
            submitButton.disabled = false;
        }
    });
}
