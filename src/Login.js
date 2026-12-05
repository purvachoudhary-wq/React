import './Login.css';


const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function generateCaptcha(length = 5) {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Lives outside the component, so it isn't reset on re-render
let captcha = generateCaptcha();

function refreshCaptcha() {
  captcha = generateCaptcha();
  document.getElementById("captcha-text").textContent = captcha;
  document.getElementById("captcha-input").value = "";
}
function Login() {
  function handleSubmit(event) {
    event.preventDefault();
    
    const form =event.target;
    const formData = new FormData(event.target);
    const email = formData.get("email").trim();
    const password = formData.get("password");
    const captchaInput = formData.get("captcha").trim();

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {
      alert("Please enter a valid email");
      return;
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(password)) {
    alert("Password must be 8+ characters with an uppercase letter, a lowercase letter, and a number");
     return;
    }

    if (captchaInput !== captcha) {
      alert("Captcha does not match. Please try again");
      refreshCaptcha();
      return;
    }
    alert("Form submitted successfully!");

    console.log(email);
    console.log(password);

    form.reset();
    refreshCaptcha();
   
  }

  return (
    <div className="login-container">
      <h2>Login Page</h2>
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label>Email</label>
        <input type="email" name="email" className="form-input"/>
      </div>
      <div className="form-group">
        <label>Password</label>
        <input type="password" name="password" className="form-input" />
      </div>
      <div className="form-group">
          <label>Captcha</label>
          <div className="captcha-box">
            <span id="captcha-text" className="captcha-text">{captcha}</span>
            <button type="button" className="captcha-refresh" onClick={refreshCaptcha}>
              ↻
            </button>
          </div>
          <input
            type="text"
            id="captcha-input"
            name="captcha"
            className="form-input"
            placeholder="Enter the captcha"
            autoComplete="off"
          />
        </div>
      <button type="submit" className="login-button">Login</button>
    </form></div>
  );
}

export default Login;