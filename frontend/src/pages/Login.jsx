import { useState } from "react";
import { Link } from "react-router-dom";
import "./../css/login.css";
import { validateLogin } from "../utils/validation";
import bankImage from "../assets/images/bank-login.png";
import { useNavigate } from "react-router-dom";
import UserService from "../services/UserService";
function Login() {

    const [login, setLogin] = useState({
        email: "",
        password: ""
    });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setLogin({
            ...login,
            [e.target.name]: e.target.value
        });
    };
    const navigate = useNavigate();
    const handleSubmit = async (e) => {

        e.preventDefault();

        const validationErrors = validateLogin(login);

        if (Object.keys(validationErrors).length > 0) {

            setErrors(validationErrors);

            return;

        }

        setErrors({});

        try {

            const response = await UserService.loginUser(login);

            alert("Login Successful");

            console.log(response.data);

            navigate("/dashboard");

        } catch (error) {

            alert("Invalid Email or Password");

            console.error(error);

        }

    };

    return (

        <div className="login-page">

            <div className="container">

                <div className="row login-card">

                    <div className="col-md-6 left-panel">

                        <h1>Digital Loan Processing</h1>

                        <p>
                            Fast, Secure and Paperless Banking Solution
                        </p>

                        <ul className="feature-list">

                            <li>✔ Easy Loan Application</li>

                            <li>✔ Instant Status Tracking</li>

                            <li>✔ Secure Document Upload</li>

                            <li>✔ Quick Approval Process</li>

                        </ul>

                        <img
                            src={bankImage}
                            alt="Bank"
                            className="bank-image"
                        />

                    </div>

                    <div className="col-md-6 right-panel">

                        <h2 className="login-title">
                            Welcome Back
                        </h2>

                        <p className="text-muted mb-4">
                            Login to continue
                        </p>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={login.email}
                                    onChange={handleChange}
                                    placeholder="Enter Email"
                                />
                                <div className="text-danger">
                                    {errors.email}
                                </div>

                            </div>

                            <div className="mb-4">

                                <label>Password</label>

                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    value={login.password}
                                    onChange={handleChange}
                                    placeholder="Enter Password"
                                />
                                <div className="text-danger">
                                    {errors.password}
                                </div>

                            </div>

                            <button
                                className="btn btn-primary btn-login">

                                Login

                            </button>

                        </form>

                        <div className="text-center mt-4">

                            Don't have an account?

                            <br />

                            <Link to="/register">

                                Register Here

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;