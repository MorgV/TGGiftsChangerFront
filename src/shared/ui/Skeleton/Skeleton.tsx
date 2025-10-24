import clsx from "classnames";
import styles from "./Skeleton.module.css";

type SkeletonProps = {
	className?: string;
};

export const Skeleton = (props: SkeletonProps) => {
	const { className, ...rest } = props;
	const classes = clsx(className, styles.skeleton);

	return (
		<div
			aria-hidden="true"
			className={classes}
			{...rest}
		/>
	);
};
