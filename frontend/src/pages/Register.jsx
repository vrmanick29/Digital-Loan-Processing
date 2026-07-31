import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserService from "../services/UserService";
import { validateRegister } from "../utils/validation";
import "../css/register.css";
import bankImage from "../assets/images/bank-login.png";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const validationErrors = validateRegister(user);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});

        const registerData = {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            password: user.password
        };

        try {

            const response = await UserService.registerUser(registerData);

            console.log(response.data);

            alert("Registration Successful!");

            navigate("/");

        } catch (error) {

            console.error(error);

            if (error.response) {

                alert(error.response.data.message);

            } else {

                alert("Registration Failed!");

            }

        }

    };

    return (

        <div className="register-page">

            <div className="container">

                <div className="row register-card">

                    {/* Left Panel */}

                    <div className="col-md-6 left-panel">

                        <h1>Digital Loan Processing</h1>

                        <p>Secure Banking Platform</p>

                        <ul className="feature-list">

                            <li>✔ Fast Loan Approval</li>

                            <li>✔ Paperless Application</li>

                            <li>✔ Secure Data Protection</li>

                            <li>✔ Instant Loan Tracking</li>

                        </ul>

                        <img
                            src={bankImage}
                            alt="Bank"
                            className="bank-image"
                        />

                    </div>

                    {/* Right Panel */}

                    <div className="col-md-6 right-panel">

                        <h2 className="register-title">

                            Create Account

                        </h2>

                        <form onSubmit={handleSubmit}>

                            {/* First Name */}

                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="First Name"
                                name="firstName"
                                value={user.firstName}
                                onChange={handleChange}
                            />

                            <div className="error">{errors.firstName}</div>

                            {/* Last Name */}

                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="Last Name"
                                name="lastName"
                                value={user.lastName}
                                onChange={handleChange}
                            />

                            <div className="error">{errors.lastName}</div>

                            {/* Email */}

                            <input
                                type="email"
                                className="form-control mb-2"
                                placeholder="Email Address"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                            />

                            <div className="error">{errors.email}</div>

                            {/* Phone */}

                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="Phone Number"
                                name="phone"
                                value={user.phone}
                                onChange={handleChange}
                            />

                            <div className="error">{errors.phone}</div>

                            {/* Password */}

                            <input
                                type="password"
                                className="form-control mb-2"
                                placeholder="Password"
                                name="password"
                                value={user.password}
                                onChange={handleChange}
                            />

                            <div className="error">{errors.password}</div>

                            {/* Confirm Password */}

                            <input
                                type="password"
                                className="form-control mb-2"
                                placeholder="Confirm Password"
                                name="confirmPassword"
                                value={user.confirmPassword}
                                onChange={handleChange}
                            />

                            <div className="error">{errors.confirmPassword}</div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-register mt-3">

                                Register

                            </button>

                            <div className="text-center mt-3">

                                Already have an account?

                                <br />

                                <Link to="/">

                                    Login Here

                                </Link>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;