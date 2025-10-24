import classNames from "classnames";
import { type ElementType, type CSSProperties, type ReactNode, memo } from "react";
import styles from "./Text.module.css";

type Variant = "title" | "header" | "large" | "medium" | "small" | "small-2";
type PredefinedColor = "primary" | "secondary" | "secondary-2" | "inverse" | "brand";

type FontSize = Variant;
type LineHeight = Variant;
type FontFamily = Variant;
type FontWeight = Variant;

type TextBaseProps = {
	as?: ElementType;
	variant?: Variant;
	fontSize?: FontSize;
	lineHeight?: LineHeight;
	fontFamily?: FontFamily;
	fontWeight?: FontWeight;
	className?: string;
	style?: CSSProperties;
	children: ReactNode;
};
type Color = PredefinedColor | (string & {});

type TextProps = TextBaseProps & {
	color?: Color;
};

const toCssVar = (
	type: "font-size" | "line-height" | "font-family" | "font-weight",
	value?: string,
): string | undefined => {
	if (!value) return undefined;
	return `var(--${type}-${value})`;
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

	const cssVars: CSSProperties = {
		...(fontSize ? { fontSize: toCssVar("font-size", fontSize) } : {}),
		...(lineHeight ? { lineHeight: toCssVar("line-height", lineHeight) } : {}),
		...(fontFamily ? { fontFamily: toCssVar("font-family", fontFamily) } : {}),
		...(fontWeight ? { fontWeight: toCssVar("font-weight", fontWeight) } : {}),
		...(color ? (isPredefinedColor ? {} : { color }) : {}),
	};

	return (
		<Component
			className={classNames(
				styles.text,
				variant ? styles[variant] : undefined,
				isPredefinedColor ? styles[`color-${color}`] : undefined,
				className,
			)}
			style={{ ...cssVars, ...style }}
			{...rest}
		>
			{children}
		</Component>
	);
});
