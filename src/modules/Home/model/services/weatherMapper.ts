import type { WeatherData } from "../types";

export type WeatherCategory = "Ясно" | "Облачно" | "Пасмурно" | "Дождь" | "Гроза";

export function getWeatherCondition(weather: WeatherData): WeatherCategory {
	const { condition } = weather;
	switch (condition) {
		case "clear":
			return "Ясно";

		case "partly-cloudy":
		case "cloudy":
			return "Облачно";

		case "overcast":
			return "Пасмурно";

		case "drizzle":
		case "light-rain":
		case "rain":
		case "moderate-rain":
		case "heavy-rain":
		case "continuous-heavy-rain":
		case "showers":
		case "wet-snow":
		case "hail":
			return "Дождь";

		case "thunderstorm":
		case "thunderstorm-with-rain":
		case "thunderstorm-with-hail":
			return "Гроза";

		case "light-snow":
		case "snow":
		case "snow-showers":
			// пока нет иконки → считаем облачно
			return "Облачно";

		default:
			return "Ясно";
	}
}

export function getWeatherIconUrl(weather: WeatherData): string {
	const cond = getWeatherCondition(weather);

	switch (cond) {
		case "Ясно":
			return "/images/weather/clear.svg";
		case "Облачно":
			return "/images/weather/cloudy.svg";
		case "Пасмурно":
			return "/images/weather/cloudy2.svg";
		case "Дождь":
			return "/images/weather/rain.svg";
		case "Гроза":
			return "/images/weather/thunderstorm.svg";
		default:
			return "/images/weather/clear.svg";
	}
}
