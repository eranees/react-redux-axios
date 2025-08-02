import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLogout } from "../store/slices/auth";
import type { RootState } from "../store";

const DashboardPage = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const isAuthenticated = useSelector((state: RootState) => state.reducer.auth.isAuthenticated);
	useEffect(() => {
		if (!isAuthenticated) {
			navigate("/login");
		}
	}, []);

	function logout() {
		dispatch(setLogout());
		navigate("/login");
	}
	return (
		<div>
			DashboardPage
			<button onClick={logout}>logout</button>
		</div>
	);
};

export default DashboardPage;
