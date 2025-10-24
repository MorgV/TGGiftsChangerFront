export type UVLevel = "low" | "medium" | "high";

export function getUVLevel(uvIndex: number): UVLevel {
	if (uvIndex <= 2) return "low";
	if (uvIndex <= 5) return "medium";
	return "high";
}

export const UV_LEVEL_TEXT: Record<UVLevel, string> = {
	low: "Низкий",
	medium: "Средний",
	high: "Высокий",
};
