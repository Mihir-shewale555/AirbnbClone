import "../Login/Login.css";

export const Login = () => {
  return (
    <div
      id="login"
      onSubmit={(e) => {
        alert("login successfully 👍");
      }}
    >
      <form action="">
        <span id="logintitle">Login Page</span>
        <div className="list">
          <label htmlFor="email">Email</label>
          <input type="text" id="email" required />
        </div>
        <div className="list">
          <label htmlFor="Password">Password</label>
          <input type="password" id="password" required />
        </div>
        <button id="loginbtn">Login</button>
      </form>
    </div>
  );
};
