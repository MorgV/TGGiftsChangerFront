import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";
import styles from "./Checkbox.module.css";

interface CheckboxProps {
	checked?: boolean;
	defaultChecked?: boolean;
	onChange?: (checked: boolean) => void;
	size?: number;
	disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
	checked,
	defaultChecked = false,
	onChange,
	size = 28,
	disabled = false,
}) => {
	const [internalChecked, setInternalChecked] = useState(defaultChecked);
	const isControlled = checked !== undefined;
	const value = isControlled ? checked! : internalChecked;

	const toggle = () => {
		if (disabled) return;
		const next = !value;
		if (!isControlled) setInternalChecked(next);
		onChange?.(next);
	};

	return (
		<button
			type="button"
			onClick={toggle}
			className={`${styles.checkbox} ${value ? styles.checked : ""}`}
			style={{ ["--size" as any]: `${size}px` }}
			aria-checked={value}
			disabled={disabled}
		>
			{value && <FaCheck className={styles.checkIcon} />}
		</button>
	);
};
