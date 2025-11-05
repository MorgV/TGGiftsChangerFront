import React, { type ButtonHTMLAttributes } from "react";
import classNames from "classnames";
import { Text } from "../Text/Text";
import styles from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	label: string;
	variant?: "primary" | "secondary" | "success" | "error" | "warning";
	textSize?: "title" | "header" | "large" | "medium" | "small" | "small-2";
};

export const Button: React.FC<ButtonProps> = ({
	label,
	variant = "primary",
	textSize = "medium",
	className,
	style,
	...rest
}) => {
	const buttonClass = classNames(styles.button, styles[variant], className);

	return (
		<button
			className={buttonClass}
			style={style}
			{...rest}
		>
			<Text
				variant={textSize}
				color="primary"
			>
				{label}
			</Text>
		</button>
	);
};
