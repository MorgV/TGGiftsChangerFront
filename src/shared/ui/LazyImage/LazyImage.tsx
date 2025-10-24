import { type ImgHTMLAttributes, memo, useState } from "react";
import { Skeleton } from "../Skeleton/Skeleton.tsx";
import styles from "./LazyImage.module.css";
import clsx from "classnames";

type AppImageProps = { className?: string } & ImgHTMLAttributes<HTMLImageElement>;

export default memo(function AppImage(props: AppImageProps) {
	const { src, className, ...rest } = props;
	const [isImageLoaded, setIsImageLoaded] = useState(false);
	const [isImageError, setIsImageError] = useState(false);

	const onLoad = () => {
		setIsImageLoaded(true);
	};

	return (
		<div className={clsx([styles.imageWrapper, className])}>
			{!isImageLoaded && <Skeleton className={styles.skeleton} />}
			<img
				{...rest}
				src={isImageError ? "/images/errorCloud" : src}
				onLoad={onLoad}
				onError={() => setIsImageError(true)}
				loading="lazy"
			/>
		</div>
	);
});
