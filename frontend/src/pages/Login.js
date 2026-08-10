import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            localStorage.setItem(
                "name",
                response.data.name
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            alert("Login Successful");

            navigate("/dashboard");

        }

        catch (err) {

            alert("Invalid Email or Password");

            console.log(err);

        }

    };

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                background: "#f5f5f5"
            }}
        >

            <div
                style={{
                    width: 350,
                    padding: 30,
                    background: "white",
                    borderRadius: 10,
                    boxShadow: "0 0 10px gray"
                }}
            >

                <h2>SupplyChainX Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    style={{
                        width:"100%",
                        padding:10,
                        marginBottom:15
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    style={{
                        width:"100%",
                        padding:10,
                        marginBottom:15
                    }}
                />

                <button
                    onClick={login}
                    style={{
                        width:"100%",
                        padding:10,
                        background:"#1976d2",
                        color:"white",
                        border:"none",
                        cursor:"pointer"
                    }}
                >
                    Login
                </button>

            </div>

        </div>

    );

}

export default Login;