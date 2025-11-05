import React, { type ReactNode, type CSSProperties } from "react";
import styles from "./OptionRow.module.css";

interface OptionRowProps {
	children: ReactNode;
	active?: boolean;
	onClick?: () => void;
	className?: string; // дополнительный класс
	style?: CSSProperties; // дополнительный стиль
}

export const OptionRow: React.FC<OptionRowProps> = ({
	children,
	active = false,
	onClick,
	className = "", // дефолтное значение пустая строка
	style = {}, // дефолтное значение пустой объект
}) => {
	return (
		<div
			className={`${styles.row} ${active ? styles.active : ""} ${className}`}
			onClick={onClick}
			role="button"
			tabIndex={0}
			style={style}
		>
			{children}
		</div>
	);
};
