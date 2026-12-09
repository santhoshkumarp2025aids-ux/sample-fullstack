
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Login() {
const navigate = useNavigate();
const location = useLocation();

const [logindata, setLogindata] = useState({
      email: "",
      password: ""
    });

function handlechange(e) {
    setLogindata({...logindata,
          [e.target.name]: e.target.value
        });
    }

    const handlesubmit = async (event) => {event.preventDefault();
        try {
            const response = await API.post("/api/users/login",logindata);
            console.log("Login Response:", response.data);

            if (response.data.success) {
                localStorage.setItem("token",response.data.token);

                const user = response.data.data;

                localStorage.setItem("user",JSON.stringify(user));

                const decoded = jwtDecode(response.data.token);

                alert("Login successful");

                if (decoded.role === "admin") {
                    navigate("/admin/admindashboard", {
                    state: user
                    });
                } else {
                    navigate("/dashboard", {
                        state: user
                    });
                }
            }

        } catch (error) {
            console.error(
                "Login failed:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        }
    };

    return (
        <>
            <div className="min-h-screen flex justify-center items-center">
                <form onSubmit={handlesubmit}>
                    <label className="block text-blue-500">Email :</label>
                    <input placeholder="Enter your email"
                        required type="email" name="email" value={logindata.email}
                        onChange={handlechange}className="border p-1 rounded"/>
                    <br />

                    <label className="block text-blue-500">Password :</label>
                    <input placeholder="Enter your password"
                        required type="password" name="password" value={logindata.password}
                        onChange={handlechange} className="border p-1 rounded"/>
                    <br /><br />

                    <button type="submit"
                        className="bg-purple-600 text-white p-3 rounded-lg font-bold hover:bg-purple-800">
                        Submit
                    </button><br/><br/>

                    <label>If you do not have an account</label><br/>

                    <button type="button" onClick={() => navigate("/register")}
                            className="bg-purple-600 text-white p-3 rounded-lg font-bold hover:bg-purple-800">Register</button>

                </form>
            </div>
        </>
    );
}

export default Login;
