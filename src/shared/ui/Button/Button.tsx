import { memo } from "react";
import classNames from "classnames";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
	children: ReactNode;
	className?: string;
	fullWidth?: boolean;
};

export const Button = memo(function Button(props: ButtonProps) {
	const { variant = "primary", children, className, ...rest } = props;

	return (
		<button
			className={classNames(styles.button, styles[variant], className)}
			{...rest}
		>
			{children}
		</button>
	);
});
