import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {

	const navigate = useNavigate();

	const token = sessionStorage.getItem("token");
	// Cierra la sesión eliminando el token almacenado.
	const handleLogout = () => {
		sessionStorage.removeItem("token");
		navigate("/login");
	};

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">

				<Link to="/">
					<span className="navbar-brand mb-0 h1">
						JWT Authentication
					</span>
				</Link>

				<div className="d-flex gap-2">

					{token ? (

						<button
							className="btn btn-danger"
							onClick={handleLogout}
						>
							Cerrar sesión
						</button>

					) : (

						<>

							<Link
								to="/signup"
								className="btn btn-outline-primary">
								Registrarse
							</Link>

							<Link
								to="/login"
								className="btn btn-primary">
								Iniciar sesión
							</Link>
						</>

					)}

				</div>

			</div>
		</nav>
	);
};