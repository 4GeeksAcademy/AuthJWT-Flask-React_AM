import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {

    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }
        // Solicita los datos protegidos al backend.
        const getPrivateData = async () => {

            try {

                const response = await fetch(backendUrl + "/api/private", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    sessionStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                setMessage(data.message);
                // Captura errores durante la petición al backend.
            } catch (error) {
                console.error(error);
            }

        };

        getPrivateData();

    }, [navigate]);

    return (
        <div className="container mt-5">

            <h1 className="mb-4">
                Zona privada
            </h1>

            <p>{message}</p>

        </div>
    );
};