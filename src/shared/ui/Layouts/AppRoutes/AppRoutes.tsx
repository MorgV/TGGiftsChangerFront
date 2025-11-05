import React from "react";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../MainLayout/MainLayout";
import { MiGiftsPage } from "../../../../modules/MiGifts/ui/Page/MiGiftsPage";

export const AppRoutes: React.FC = () => {
	return (
		<MainLayout>
			<Routes>
				<Route
					path="/"
					element={<MiGiftsPage />}
				/>
				<Route
					path="/profile"
					element={<div>profile</div>}
				/>
				<Route
					path="/exchange"
					element={<div>exchange</div>}
				/>
			</Routes>
		</MainLayout>
	);
};
