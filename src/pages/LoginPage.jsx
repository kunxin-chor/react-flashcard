import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../atoms/AuthAtom";

export default function LoginPage() {

    const [user, setUser] = useState({
        email: "",
        password: ""
    });
    const [error, setError] = useState("");
    const [_, navigate] = useLocation();
    const { login } = useAuth();

    const processLogin = async () => {
        try {
            await login(user);
            const next = new URLSearchParams(window.location.search).get("next") || "/";
            navigate(next);
        } catch (error) {
            setError(error.message);
        }


    }
    return <>
        <h1>Login</h1>
        {error && <div className="alert alert-danger">{error}</div>}
        <div>
            <label className="form-label">Email:</label>
            <input className="form-control"
                type="text"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })} />
        </div>
        <div>
            <label className="form-label">Password:</label>
            <input className="form-control"
                type="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })} />
        </div>
        <button className="btn btn-primary mt-3" onClick={processLogin}>Login</button>
    </>
}