
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dashboard() {

    const location = useLocation();

    const [userdata, setUserdata] = useState(() => {
        if (location.state) {
            return location.state;
        }

        try {
            return JSON.parse(
                localStorage.getItem("user") || "null"
            );
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (location.state) {
            setUserdata(location.state);

            localStorage.setItem(
                "user",
                JSON.stringify(location.state)
            );
        }
    }, [location.state]);

    const checkendpoint = async () => {
        try {
            const response = await API.get("/api/get");
            console.log(response.data);
        } catch (error) {
            console.error(
                "API Error:",
                error.response?.data || error.message
            );
        }
    };

    return (
        <>
            <h1 className="text-3xl font-bold text-blue-500">
                Dashboard
            </h1>
            <br />
            <button onClick={checkendpoint} className="bg-blue-500 text-white p-2 rounded">
                CLICK ME</button>
        </>
    );
}

export default Dashboard;
