// import { memo } from "react";
// import { Button } from "../../../../shared/ui/Button/Button";
// import { Text } from "../../../../shared/ui/Text/Text";
// import { Icon } from "../../../../shared/ui/Icon/Icon";
// import styles from "./GeoButton.module.css";
// import { useGeoLocation } from "../../../../shared/hooks/useGeoLocation";
// import { Skeleton } from "../../../../shared/ui/Skeleton/Skeleton";
// import clsx from "classnames";

// type GeoButtonProps = {
// 	variant?: "primary" | "secondary";
// 	handleFetchCity: (lat: number, lon: number, isError: boolean) => void;
// 	city?: string;
// 	isFetching?: boolean;
// 	onClear?: () => void;
// };

// export const GeoButton = memo(function GeoButton(props: GeoButtonProps) {
// 	const { variant = "primary", handleFetchCity, city, isFetching } = props;

// 	const { requestLocation, loading } = useGeoLocation(
// 		({ latitude, longitude }) => {
// 			handleFetchCity(latitude, longitude, false);
// 		},
// 		() => {
// 			handleFetchCity(0, 0, true);
// 		},
// 	);

// 	// const handleClearClick = useCallback(
// 	// 	(e: React.MouseEvent) => {
// 	// 		e.stopPropagation(); // чтобы не сработал requestLocation
// 	// 		onClear?.();
// 	// 	},
// 	// 	[onClear],
// 	// );

// 	const isCityLoading = isFetching && !city;

// 	let content;
// 	if (city) {
// 		content = (
// 			<Button
// 				variant={variant}
// 				onClick={requestLocation}
// 				disabled={loading}
// 				className={styles.geoButtonSuccess}
// 				data-testid={"geoButton-success"}
// 			>
// 				<div className={styles.geoTextSuccess}>
// 					<Icon
// 						src="/images/geo.svg"
// 						alt=""
// 						size={24}
// 					/>
// 					<Text
// 						as="span"
// 						variant="large"
// 						data-testid={"geoButton-success-text"}
// 					>
// 						{city}
// 					</Text>
// 				</div>
// 				{/*<Icon*/}
// 				{/*	src="/images/closeIcon.svg"*/}
// 				{/*	alt="Close button"*/}
// 				{/*	size={12}*/}
// 				{/*	className={styles.closeIcon}*/}
// 				{/*	onClick={handleClearClick}*/}
// 				{/*	data-testid="closeButton"*/}
// 				{/*/>*/}
// 			</Button>
// 		);
// 	} else {
// 		content = (
// 			<Button
// 				variant={variant}
// 				onClick={requestLocation}
// 				disabled={loading || isFetching}
// 				className={styles.geoButton}
// 				data-testid={"geoButton-default"}
// 			>
// 				<Icon
// 					src="/images/geo.svg"
// 					alt=""
// 					size={24}
// 					data-testid={"geoButton-closeButton"}
// 				/>
// 				<Text
// 					as="span"
// 					variant="large"
// 					color="brand"
// 					data-testid={"geoButton-default-text"}
// 				>
// 					Отправить геолокацию
// 				</Text>
// 			</Button>
// 		);
// 	}

// 	return (
// 		<div className={styles.geoButtonWrapper}>
// 			{isCityLoading && <Skeleton className={clsx(styles.skeleton, styles.geoButton)} />}
// 			{content}
// 		</div>
// 	);
// });
