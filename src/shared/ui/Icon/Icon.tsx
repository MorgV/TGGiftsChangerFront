import { memo } from "react";
import classNames from "classnames";
import styles from "./Icon.module.css";

type IconProps = {
	src: string;
	alt?: string;
	className?: string;
	size?: number | string;
} & React.ImgHTMLAttributes<HTMLImageElement>;

export const Icon = memo(function Icon(props: IconProps) {
	const { src, alt = "", className, size, ...rest } = props;

	return (
		<img
			src={src}
			alt={alt}
			className={classNames(styles.icon, className)}
			width={size}
			height={size}
			{...rest}
		/>
	);
});
