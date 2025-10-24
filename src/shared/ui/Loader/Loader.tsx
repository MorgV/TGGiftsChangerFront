import { memo } from "react";
import { Icon } from "../Icon/Icon";
import styles from "./Loader.module.css";

export const Loader = memo(function Loader() {
	return (
		<div className={styles.loader}>
			<Icon
				src="/images/loader.svg"
				alt="loader"
				className={styles.loaderIcon}
			/>
		</div>
	);
});
