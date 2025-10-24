// ForecastContainer.tsx
import { Card } from "../../../../shared/ui/Card/Card";
import { Icon } from "../../../../shared/ui/Icon/Icon";
import { Text } from "../../../../shared/ui/Text/Text";
import styles from "./ForecastContainer.module.css";

const weatherData = [
	{ day: "Сегодня", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Пт", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Сб", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Вс", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Пн", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Вт", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Ср", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Чт", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Пт", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
	{ day: "Сб", icon: "🌤️", nightTemp: 18, dayTemp: 23 },
];

export function ForecastContainer() {
	return (
		<Card className={styles.container}>
			<Text
				as={"h2"}
				variant="small"
				color="secondary"
			>
				Прогноз на 10 дней
			</Text>
			{weatherData.map((el, index) => (
				<div
					key={index}
					className={styles.item}
				>
					<Text className={styles.day}>{el.day}</Text>
					<Icon
						src="/images/weather/cloudy.svg"
						className={styles.icon}
					/>
					<Text
						color={"secondary"}
						className={styles.nightTemp}
					>
						Ночью {el.nightTemp}°
					</Text>
					<Text className={styles.dayTemp}>Днем {el.dayTemp}°</Text>
				</div>
			))}
		</Card>
	);
}
