// import { memo, useCallback } from "react";
// import type { GridImage } from "../../model/types";
// import styles from "./ImagesGrid.module.css";
// import { Skeleton } from "../../../../shared/ui/Skeleton/Skeleton";
// import clsx from "classnames";
// import { Icon } from "../../../../shared/ui/Icon/Icon.tsx";
// import LazyImage from "../../../../shared/ui/LazyImage/LazyImage.tsx";
// import { Text } from "../../../../shared/ui/Text/Text.tsx";

// type ImagesGridProps = {
// 	images?: GridImage[];
// 	isLoaded?: boolean;
// 	isError?: boolean;
// };

// export default memo(function ImagesGrid(props: ImagesGridProps) {
// 	const { images = [], isError, isLoaded } = props;

// 	const getGridImageStyles = useCallback((image: GridImage) => {
// 		return {
// 			gridColumn: `span ${image.width}`,
// 			gridRow: `span ${image.height}`,
// 			width: `100%`,
// 			aspectRatio: `${image.width}/${image.height}`,
// 		};
// 	}, []);

// 	let content;
// 	if (isLoaded) {
// 		content = images.map((image, index) => {
// 			return (
// 				<div
// 					key={index}
// 					className={clsx(styles.gridItem, { [styles.gridErrorItem]: image.url === null })}
// 					style={getGridImageStyles(image)}
// 				>
// 					{image.url ? (
// 						<LazyImage
// 							src={image.url}
// 							alt={`Элемент одежды ${index + 1}`}
// 							className={styles.image}
// 						/>
// 					) : (
// 						<Icon
// 							width={"70%"}
// 							height={"70%"}
// 							src={"/images/errorCloud.svg"}
// 						/>
// 					)}
// 				</div>
// 			);
// 		});
// 	} else if (isError) {
// 		content = (
// 			<>
// 				<div className={clsx(styles.gridErrorItem, styles.gridItem, styles.minHeightBig)}>
// 					<Icon
// 						width={"40%"}
// 						height={"40%"}
// 						src={"/images/errorClouds.svg"}
// 					/>
// 					<Text
// 						style={{ margin: "0 12px" }}
// 						color={"secondary-2"}
// 					>
// 						Не загрузилось. Попробуй обновить страницу
// 					</Text>
// 				</div>
// 				{Array.from({ length: 5 }, () => (
// 					<div className={clsx(styles.gridErrorItem, styles.gridItem, styles.minHeight)}>
// 						<Icon
// 							width={"70%"}
// 							height={"70%"}
// 							src={"/images/errorCloud.svg"}
// 						/>
// 					</div>
// 				))}
// 			</>
// 		);
// 	} else {
// 		content = (
// 			<>
// 				<Skeleton className={clsx(styles.skeletonGridItem, styles.minHeightBig)} />
// 				<Skeleton className={clsx(styles.skeletonGridItem, styles.minHeight)} />
// 				<Skeleton className={clsx(styles.skeletonGridItem, styles.minHeight)} />

// 				<Skeleton className={clsx(styles.skeletonGridItem, styles.minHeight)} />
// 				<Skeleton className={clsx(styles.skeletonGridItem, styles.minHeight)} />
// 				<Skeleton className={clsx(styles.skeletonGridItem, styles.minHeight)} />
// 			</>
// 		);
// 	}

// 	return (
// 		<div
// 			className={styles.grid}
// 			data-testid={"images-grid"}
// 		>
// 			{content}
// 		</div>
// 	);
// });
