import classNames from "classnames";
import { type ElementType, type CSSProperties, type ReactNode, memo } from "react";
import styles from "./Text.module.css";

type Variant = "title" | "header" | "large" | "medium" | "small" | "small-2";
type PredefinedColor = "primary" | "secondary" | "secondary-2" | "inverse" | "brand";

type TextBaseProps = {
	as?: ElementType;
	variant?: Variant;
	fontSize?: string;
	lineHeight?: string;
	fontFamily?: string;
	fontWeight?: string;
	className?: string;
	style?: CSSProperties;
	children: ReactNode;
};

type Color = PredefinedColor | (string & {});

type TextProps = TextBaseProps & {
	color?: Color;
};

const predefinedColors = new Set(["primary", "secondary", "secondary-2", "inverse", "brand"]);

export const Text = memo(function Text(props: TextProps) {
	const {
		as: Component = "span",
		variant,
		fontSize,
		lineHeight,
		fontFamily,
		fontWeight,
		color,
		className,
		style,
		children,
		...rest
	} = props;

	const isPredefinedColor = color ? predefinedColors.has(color as string) : false;

	// 🔹 если есть variant — тянем шрифт из CSS переменной, иначе используем обычные свойства
	const cssVars: CSSProperties = {
		...(variant ? { font: `var(--font-${variant})` } : {}),
		...(fontSize ? { fontSize } : {}),
		...(lineHeight ? { lineHeight } : {}),
		...(fontFamily ? { fontFamily } : {}),
		...(fontWeight ? { fontWeight } : {}),
		...(color ? (isPredefinedColor ? {} : { color }) : {}),
	};

	return (
		<Component
			className={classNames(
				styles.text,
				variant && styles[variant],
				isPredefinedColor && styles[`color-${color}`],
				className,
			)}
			style={{ ...cssVars, ...style }}
			{...rest}
		>
			{children}
		</Component>
	);
});
