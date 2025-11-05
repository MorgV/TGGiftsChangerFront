import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./MainLayout.module.css";

type MainLayoutProps = {
	children: React.ReactNode;
};

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
	const location = useLocation();

	return (
		<div className={styles.wrapper}>
			<main className={styles.mainContent}>{children}</main>

			<footer className={styles.footer}>
				<nav className={styles.nav}>
					<Link
						to="/exchange"
						className={location.pathname === "/exchange" ? styles.active : ""}
					>
						Exchange
					</Link>
					<Link
						to="/exchange"
						className={location.pathname === "/exchange" ? styles.active : ""}
					>
						+
					</Link>
					<Link
						to="/"
						className={location.pathname === "/" ? styles.active : ""}
					>
						MiGifts
					</Link>
					<Link
						to="/profile"
						className={location.pathname === "/profile" ? styles.active : ""}
					>
						Profile
					</Link>
				</nav>
			</footer>
		</div>
	);
};
