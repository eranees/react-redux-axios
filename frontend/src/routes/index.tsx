import { Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

const Router = () => {
	return (
		<div>
			<Routes>
				<Route path="login" element={<LoginPage />} />
				<Route path="dashboard" element={<DashboardPage />} />
			</Routes>
		</div>
	);
};

export default Router;
