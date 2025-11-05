// Input.tsx
import classNames from "classnames";
import styles from "./Input.module.css";
import { type FC, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	className?: string;
}

export const Input: FC<InputProps> = ({ className, ...props }) => (
	<input
		{...props}
		className={classNames(styles.input, className)}
	/>
);
