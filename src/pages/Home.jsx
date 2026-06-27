import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()

	return (
		<div className="text-center mt-5">
			<h1>Hello Rigo!!</h1>
			<Link className="btn btn-primary" to="/contacts">Contacts</Link>
			<Link className="btn btn-success" to="/add-contact">Add Contact</Link>
		</div>
	);
}; 