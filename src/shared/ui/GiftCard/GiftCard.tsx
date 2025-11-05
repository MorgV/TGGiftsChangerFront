import type { FC } from "react";
import { Text } from "../Text/Text";
import styles from "./GiftCard.module.css";

interface GiftCardProps {
	title: string;
	description: string;
}

export const GiftCard: FC<GiftCardProps> = ({ title, description }) => (
	<div className={styles.card}>
		<Text
			variant="header"
			color="primary"
			as="h3"
			className={styles.title}
		>
			{title}
		</Text>
		<Text
			variant="medium"
			color="secondary-2"
			as="p"
			className={styles.description}
		>
			{description}
		</Text>
	</div>
);
