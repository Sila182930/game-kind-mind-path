import { login } from "../core/gameApi.js";
import { setAuth, setPlayer, setProgress } from "../core/state.js";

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

            <section class="login-card" aria-labelledby="loginTitle">
                <span class="card-corner card-corner-top-left" aria-hidden="true"></span>
                <span class="card-corner card-corner-top-right" aria-hidden="true"></span>
                <span class="card-corner card-corner-bottom-left" aria-hidden="true"></span>
                <span class="card-corner card-corner-bottom-right" aria-hidden="true"></span>

                <h2 id="loginTitle">WELCOME, ADVENTURER</h2>
                <p class="login-subtitle">Your next chapter awaits.</p>

                <form class="login-form" id="loginForm">
                    <label for="studentId">Student ID</label>
                    <div class="login-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20 21v-2a7 7 0 0 0-14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
                        </svg>
                        <input id="studentId" name="studentId" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="Enter your student ID." autocomplete="username" required>
                    </div>

                    <label for="password">Password</label>
                    <div class="login-input-wrap">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="5" y="10" width="14" height="11" rx="1.5" />
                            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                        </svg>
                        <input id="password" name="password" type="password" placeholder="Enter your password." autocomplete="current-password" required>
                        <button class="password-toggle" id="passwordToggle" type="button" aria-label="Show password" aria-pressed="false">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                                <circle cx="12" cy="12" r="2.5" />
                            </svg>
                        </button>
                    </div>

                    <div class="login-options">
                        <label class="remember-option" for="rememberMe">
                            <input id="rememberMe" name="rememberMe" type="checkbox">
                            <span>Remember Me</span>
                        </label>
                        <button class="forgot-password" id="forgotPassword" type="button">Forgot Password?</button>
                    </div>
                    <p class="login-message" id="loginMessage" role="status" aria-live="polite"></p>

                    <button class="login-submit" type="submit">
                        <span>LOGIN</span>
                    </button>
                </form>

                <p class="signup-prompt">Don't have an account? <a href="#00-register">Sign Up</a></p>
                <p class="terms-copy">By continuing, you agree to our<br><span>Terms &amp; Privacy Policy</span></p>
            </section>
        </main>
    `;

    const form = container.querySelector("#loginForm");
    const password = container.querySelector("#password");
    const passwordToggle = container.querySelector("#passwordToggle");
    const loginMessage = container.querySelector("#loginMessage");
    const studentId = container.querySelector("#studentId");

    studentId.addEventListener("input", () => {
        studentId.value = studentId.value.replace(/\D/g, "");
    });

    passwordToggle.addEventListener("click", () => {
        const isVisible = password.type === "text";
        password.type = isVisible ? "password" : "text";
        passwordToggle.setAttribute("aria-pressed", String(!isVisible));
        passwordToggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
    });

    container.querySelector("#forgotPassword").addEventListener("click", () => {
        loginMessage.textContent = "Password recovery is not available in this demo.";
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const submitButton = form.querySelector('[type="submit"]');
        submitButton.disabled = true;
        loginMessage.textContent = "Signing in...";

        try {
            const result = await login(studentId.value, password.value);
            setAuth({
                studentId: studentId.value,
                fullName: result.fullName,
                token: result.token
            });
            setPlayer({
                name: result.progress?.playerName || "",
                gender: result.progress?.gender || ""
            });
            setProgress({
                totalScore: result.progress?.totalScore,
                totalDurationSec: result.progress?.totalDurationSec,
                unlockedItems: result.progress?.unlockedItems,
                isCompleted: result.progress?.isCompleted
            });
            window.location.hash = `#${result.progress?.sceneId || "01-start"}`;
        } catch (error) {
            loginMessage.textContent = error instanceof TypeError
                ? "Unable to reach the login API. Check the Apps Script URL, deployment access, and CORS."
                : error.message;
        } finally {
            submitButton.disabled = false;
        }
    });
}
