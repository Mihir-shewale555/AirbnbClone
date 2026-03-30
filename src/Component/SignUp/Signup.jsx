import "../SignUp/Signup.css";

export const SignUp = () => {
  return (
    <div id="signup">
      <form action="">
        <span id="signuptitle">Sign Up Page</span>
        <div className="list">
          <label htmlFor="name">UserName</label>
          <input type="text" id="name" required />
        </div>
        <div className="list">
          <label htmlFor="email">Email</label>
          <input type="text" id="email" required />
        </div>
        <div className="list">
          <label htmlFor="Password1">Password</label>
          <input type="password" id="password1" required />
        </div>

        <div className="list">
          <label htmlFor="Password2">Confirm Password</label>
          <input type="password" id="password2" required />
        </div>
        <button id="signupbtn">Signup</button>
      </form>
    </div>
  );
};
