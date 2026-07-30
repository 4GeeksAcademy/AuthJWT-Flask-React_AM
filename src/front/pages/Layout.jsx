import { Outlet } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

// Mantiene el Navbar y el Footer en todas las páginas de la aplicación.
export const Layout = () => {
    return (
        <ScrollToTop>

            <div className="d-flex flex-column min-vh-100">

                <Navbar />

                <main className="flex-grow-1">
                    <Outlet />
                </main>

                <Footer />

            </div>

        </ScrollToTop>
    );
};