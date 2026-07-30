import { useEffect, useState } from "react";

export const Private = () => {

    const [message, setMessage] = useState("");

    useEffect(() => {

        const getPrivateData = async () => {

            try {

                const backendUrl = import.meta.env.VITE_BACKEND_URL;
                const token = sessionStorage.getItem("token");

                console.log("Token:", token);
                console.log("Authorization:", `Bearer ${token}`);

                const response = await fetch(backendUrl + "/api/private", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    console.log(data.msg || data.message);
                    return;
                }

                setMessage(data.message);

            } catch (error) {
                console.error(error);
            }

        };

        getPrivateData();

    }, []);

    return (
        <div className="container mt-5">

            <h1 className="mb-4">
                Zona privada
            </h1>

            <p>{message}</p>

        </div>
    );
};