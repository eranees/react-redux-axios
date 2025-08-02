import Router from "../routes";

const MainLayout = () => {
	return (
		<div>
			<header>Header</header>
			<Router />
			<header>Footer</header>
		</div>
	);
};

export default MainLayout;
