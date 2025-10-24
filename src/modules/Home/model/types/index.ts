export type GridImage = {
	width: number;
	height: number;
	url: string | null;
};

export type ContentGenerationParams = {
	telegramId: string | number;
	scenario: string;
	latitude: number;
	longitude: number;
};

export type WeatherData = {
	city: string;
	temp: number;
	feelsLike: number;
	humidity: number;
	humidityNight: number;
	windSpeed: number;
	defPressureMm: number;
	isThunder: boolean;
	uvIndex: number;
	precProb: number;
	condition: string;
	precType: number;
	precStrength: number;
	cloudness: number;
};

export type Scenario = "regular" | "office" | "party" | "sport";

export type JobStatus = "completed" | "processing" | "failed";
