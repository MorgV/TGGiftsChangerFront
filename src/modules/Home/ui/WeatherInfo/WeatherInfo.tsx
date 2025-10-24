// import styles from "./WeatherInfo.module.css";
// import { Card } from "../../../../shared/ui/Card/Card";
// import { Icon } from "../../../../shared/ui/Icon/Icon";
// import { Text } from "../../../../shared/ui/Text/Text";
// import { Skeleton } from "../../../../shared/ui/Skeleton/Skeleton";
// import { CircularProgressBar } from "../CircularProgressBar/CircularProgressBar";
// import type { WeatherData } from "../../model/types";
// import classNames from "classnames";
// import { getWeatherCondition, getWeatherIconUrl } from "../../model/services/weatherMapper";
// import { getUVLevel, UV_LEVEL_TEXT } from "../../model/services/uvIndex";

// type WeatherCardProps = {
// 	title: string | number | React.ReactNode;
// 	icon?: string;
// 	iconSize?: number;
// 	subtitle: string;
// 	subtext: string;
// 	children?: React.ReactNode;
// 	isError?: boolean;
// };

// // ---- Компонент карточки ----WeatherData
// function WeatherCard(props: WeatherCardProps) {
// 	const { title, icon, iconSize = 40, subtitle, subtext, isError, children } = props;

// 	return (
// 		<Card className={styles.weatherInfoCard}>
// 			<Text
// 				as="h3"
// 				variant="title"
// 			>
// 				{title}
// 			</Text>
// 			<div className={styles.weatherInfo}>
// 				{icon && (
// 					<Icon
// 						src={icon}
// 						size={iconSize}
// 					/>
// 				)}
// 				<div className={styles.weatherText}>
// 					<Text
// 						as="h4"
// 						variant="small"
// 					>
// 						{subtitle}
// 					</Text>
// 					{subtext && (
// 						<Text
// 							as="p"
// 							variant="small-2"
// 							color={isError ? "secondary-2" : "secondary"}
// 							lineHeight="small-2"
// 						>
// 							{subtext}
// 						</Text>
// 					)}
// 				</div>
// 				{children}
// 			</div>
// 		</Card>
// 	);
// }

// type WeatherInfoProps = { weatherData?: WeatherData; isLoaded?: boolean; isError?: boolean };

// export function WeatherInfo(props: WeatherInfoProps) {
// 	const { isLoaded, isError, weatherData = {} as WeatherData } = props;
// 	const { temp, feelsLike, humidity, humidityNight, uvIndex } = weatherData;

// 	const feelsLikeRounded = Math.round(feelsLike);

// 	const weatherCondition = getWeatherCondition(weatherData);
// 	const weatherIcon = getWeatherIconUrl(weatherData);

// 	const uvLevel = getUVLevel(uvIndex);

// 	let content;
// 	if (isError) {
// 		content = (
// 			<>
// 				{Array.from({ length: 3 }, () => (
// 					<WeatherCard
// 						title={
// 							<Icon
// 								size={36}
// 								src={"/images/sadSmile.svg"}
// 							/>
// 						}
// 						subtitle={""}
// 						subtext={"Ничего не нашлось.\n Попробуй обновить страницу"}
// 						isError
// 					/>
// 				))}
// 			</>
// 		);
// 	} else if (!isLoaded) {
// 		content = (
// 			<div
// 				className={classNames(styles.weatherInfoWrapper)}
// 				data-testid="weather-info-section-skeleton"
// 			>
// 				{Array(3)
// 					.fill(0)
// 					.map((_, i) => (
// 						<Skeleton
// 							key={i}
// 							className={styles.skeletonWeatherInfo}
// 						/>
// 					))}
// 			</div>
// 		);
// 	} else {
// 		content = (
// 			<>
// 				<WeatherCard
// 					title={`${temp}°`}
// 					icon={weatherIcon}
// 					subtitle={weatherCondition}
// 					subtext={`Ощущается как ${feelsLikeRounded}°`}
// 				/>

// 				<WeatherCard
// 					title={`${humidity}%`}
// 					icon="/images/weather/humidity.svg"
// 					subtitle="Влажность"
// 					subtext={`Ночью ${humidityNight}%`}
// 				/>

// 				<WeatherCard
// 					title={<CircularProgressBar value={uvIndex} />}
// 					subtitle={UV_LEVEL_TEXT[uvLevel]}
// 					subtext={uvLevel === "high" ? "Требуется солнцезащита" : "Солнцезащита не требуется"}
// 				/>
// 			</>
// 		);
// 	}

// 	return (
// 		<div
// 			className={styles.weatherInfoWrapper}
// 			data-testid="weather-info-section"
// 		>
// 			{content}
// 		</div>
// 	);
// }
