// import { memo } from "react";
// import { Card } from "../../../../shared/ui/Card/Card";
// import { GeoButton } from "../GeoButton/GeoButton";
// import { Text } from "../../../../shared/ui/Text/Text";
// import { Icon } from "../../../../shared/ui/Icon/Icon";
// import styles from "./GeoRequestCard.module.css";

// type GeoRequestCardProps = {
// 	handleFetchCity: (lat: number, lon: number, isError: boolean) => void;
// 	hasError?: boolean;
// };

// export const GeoRequestCard = memo(function GeoRequestCard(props: GeoRequestCardProps) {
// 	const { handleFetchCity, hasError } = props;

// 	if (hasError) {
// 		return (
// 			<Card className={styles.emptyCard}>
// 				<Icon
// 					src="/images/sadSmile.svg"
// 					alt="Sad smile icon"
// 					className={styles.iconPlaceholder}
// 				/>

// 				<Text
// 					as="p"
// 					variant="medium"
// 					color="secondary-2"
// 					className={styles.emptyText}
// 					data-testid="geoRequestCard-error-message"
// 				>
// 					Ничего не нашлось.
// 					<br />
// 					Попробуй обновить геолокацию.
// 				</Text>

// 				<GeoButton
// 					variant="secondary"
// 					handleFetchCity={handleFetchCity}
// 				/>
// 			</Card>
// 		);
// 	}

// 	return (
// 		<Card className={styles.emptyCard}>
// 			<Icon
// 				src="/images/smile.svg"
// 				alt="Smile icon"
// 				className={styles.iconPlaceholder}
// 			/>

// 			<Text
// 				as="p"
// 				variant="medium"
// 				color="secondary-2"
// 				className={styles.emptyText}
// 				data-testid="geoRequestCard-default-message"
// 			>
// 				Здесь пока ничего нет. <br />
// 				Попробуй отправить геолокацию
// 			</Text>

// 			<GeoButton
// 				variant="secondary"
// 				handleFetchCity={handleFetchCity}
// 			/>
// 		</Card>
// 	);
// });
