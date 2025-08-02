import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLogin } from "../store/slices/auth";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../store";

const LoginPage = () => {
	const navigate = useNavigate();

	const dispatch = useDispatch();

	const [formData, setFormData] = useState({ email: "", password: "" });

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	async function login(e: any) {
		e.preventDefault();
		try {
			const response = await axios.post("http://localhost:3000/login", JSON.stringify(formData), {
				headers: { "Content-Type": "application/json" },
			});
			console.log("res", response.data);
			const { accessToken } = response.data;
			dispatch(setLogin({ accessToken, isAuthenticated: true }));
			navigate("/dashboard");
		} catch (error) {
			const message = error?.response?.data?.message;
			console.error("err", error);
			alert(message);
		}
	}
	const isAuthenticated = useSelector((state: RootState) => state.reducer.auth.isAuthenticated);
	useEffect(() => {
		if (isAuthenticated) {
			navigate("/dashboard");
		}
	});

	return (
		<div style={{ marginTop: "50px", marginBottom: "50px" }}>
			<form onSubmit={login} style={{ display: "flex", flexDirection: "column" }}>
				<input
					type="email"
					onChange={handleChange}
					name="email"
					placeholder="Enter email"
					style={{ width: "200px" }}
					value={formData.email}
					required
				/>
				<input
					type="text"
					onChange={handleChange}
					name="password"
					placeholder="Enter password"
					style={{ width: "200px" }}
					value={formData.password}
					required
				/>
				<input type="submit" value="Login" style={{ width: "100px", cursor: "pointer" }} />
			</form>
		</div>
	);
};

export default LoginPage;
