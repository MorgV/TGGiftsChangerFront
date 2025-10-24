import { memo } from "react";
import type { ReactNode } from "react";
import classNames from "classnames";
import styles from "./Card.module.css";

type CardProps = {
	children: ReactNode;
	className?: string;
};

export const Card = memo(function Card(props: CardProps) {
	const { children, className, ...rest } = props;

	return (
		<section
			className={classNames(styles.root, className)}
			{...rest}
		>
			{children}
		</section>
	);
});
