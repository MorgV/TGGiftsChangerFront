// import { memo } from "react";
// import { Card } from "../../../../shared/ui/Card/Card";
// import { GeoButton } from "../GeoButton/GeoButton";
// import { Text } from "../../../../shared/ui/Text/Text";
// import { Icon } from "../../../../shared/ui/Icon/Icon";
// import styles from "./HomeCard.module.css";

// type HomeCardProps = {
// 	city?: string;
// 	handleFetchCity: (lat: number, lon: number, isError: boolean) => void;
// 	isLoading?: boolean;
// 	onClear: () => void;
// };
// export const HomeCard = memo(function HomeCard(props: HomeCardProps) {
// 	const { city, handleFetchCity, isLoading, onClear } = props;

// 	return (
// 		<Card className={styles.homeCard}>
// 			<Icon
// 				src="/images/bg-deco.svg"
// 				alt=""
// 				className={styles.decorImage}
// 			/>
// 			<div className={styles.imageToBg}>
// 				<Text
// 					as="h1"
// 					variant="header"
// 					color="inverse"
// 					className={styles.title}
// 				>
// 					Что наденешь?
// 				</Text>
// 				<Text
// 					as="p"
// 					variant="medium"
// 					color="inverse"
// 					fontFamily="title"
// 					className={styles.subtitle}
// 				>
// 					Отправь локацию, чтобы подобрать образ по погоде на сегодня
// 				</Text>
// 				<GeoButton
// 					handleFetchCity={handleFetchCity}
// 					city={city || ""}
// 					isFetching={isLoading}
// 					onClear={onClear}
// 				/>
// 			</div>
// 		</Card>
// 	);
// });
