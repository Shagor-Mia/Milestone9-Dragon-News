import { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthContext";
import { useLocation } from "react-router";

const Login = () => {
  const { logIn } = use(AuthContext);
  const [error, setError] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    logIn(email, password)
      .then((result) => {
        const res = result.user;
        console.log(res);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((err) => {
        const errCode = err.code;
        // const errMsg=err.message
        setError(errCode);
      });
  };
  return (
    <div className=" flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-7">
        <h2 className="text-2xl font-semibold text-center">
          Login Your Account
        </h2>
        <form onSubmit={handleLogin} className="card-body">
          <div className="border-t-2 text-gray-200 "></div>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              required
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
              required
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            {error && <p className="text-secondary">{error}</p>}
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
          <p className="font-semibold">
            Dont’t Have An Account ?{" "}
            <Link to={"/auth/register"} className="text-secondary">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
