import { useState } from "react";
import type { Coords } from "../types";

// Попробуем импортировать Telegram SDK (если доступен)
let telegramLocationManager: any = null;
try {
	const telegramSdk = await import("@telegram-apps/sdk");
	telegramLocationManager = telegramSdk.locationManager;
} catch {
	// SDK недоступен, будем использовать только navigator
}

type LocationMethod = "auto" | "navigator" | "telegram";

export function useGeoLocation(
	onSuccess: (coords: Coords) => void,
	onError?: (message: string) => void,
	method: LocationMethod = "auto",
) {
	const [loading, setLoading] = useState(false);

	// Проверка доступности методов
	const isNavigatorSupported = !!navigator.geolocation;
	const isTelegramSupported = telegramLocationManager?.isSupported?.() ?? false;

	// Получение координат через Navigator API
	const getLocationViaNavigator = (): Promise<Coords> => {
		return new Promise((resolve, reject) => {
			if (!isNavigatorSupported) {
				reject(new Error("Геолокация не поддерживается в этом браузере"));
				return;
			}

			navigator.geolocation.getCurrentPosition(
				(position) => {
					const { latitude, longitude } = position.coords;
					resolve({ latitude, longitude });
				},
				(err) => {
					let errorMessage = "Ошибка получения геопозиции";
					switch (err.code) {
						case err.PERMISSION_DENIED:
							errorMessage = "Доступ к геолокации запрещен";
							break;
						case err.POSITION_UNAVAILABLE:
							errorMessage = "Местоположение недоступно";
							break;
						case err.TIMEOUT:
							errorMessage = "Превышено время ожидания";
							break;
						default:
							errorMessage = `Ошибка получения геопозиции: ${err.message}`;
					}
					reject(new Error(errorMessage));
				},
				{
					enableHighAccuracy: true,
					timeout: 10000,
					maximumAge: 60000,
				},
			);
		});
	};

	// Получение координат через Telegram API
	const getLocationViaTelegram = async (): Promise<Coords> => {
		if (!isTelegramSupported) {
			throw new Error("Telegram Location Manager не поддерживается");
		}

		// Монтируем, если не смонтирован
		if (!telegramLocationManager.isMounted()) {
			if (!telegramLocationManager.mount.isAvailable()) {
				throw new Error("Не удается инициализировать Telegram Location Manager");
			}
			await telegramLocationManager.mount();
		}

		if (!telegramLocationManager.requestLocation.isAvailable()) {
			throw new Error("Метод requestLocation недоступен в Telegram");
		}

		const location = await telegramLocationManager.requestLocation();
		return {
			latitude: location.latitude,
			longitude: location.longitude,
		};
	};

	// Определение метода получения координат
	const determineMethod = (): LocationMethod => {
		if (method !== "auto") {
			return method;
		}

		// Приоритет: Telegram API > Navigator API
		if (isTelegramSupported) {
			return "telegram";
		} else if (isNavigatorSupported) {
			return "navigator";
		}

		throw new Error("Ни один метод получения геолокации не доступен");
	};

	const requestLocation = async () => {
		setLoading(true);

		try {
			const selectedMethod = determineMethod();
			let coords: Coords;

			switch (selectedMethod) {
				case "navigator":
					coords = await getLocationViaNavigator();
					break;
				case "telegram":
					coords = await getLocationViaTelegram();
					break;
				default:
					throw new Error(`Неподдерживаемый метод: ${selectedMethod}`);
			}

			onSuccess(coords);
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : "Неизвестная ошибка";

			// Если выбран автометод и основной способ не сработал, пробуем резервный
			if (method === "auto") {
				try {
					const fallbackMethod = isTelegramSupported ? "navigator" : "telegram";
					let fallbackCoords: Coords;

					if (fallbackMethod === "navigator" && isNavigatorSupported) {
						fallbackCoords = await getLocationViaNavigator();
					} else if (fallbackMethod === "telegram" && isTelegramSupported) {
						fallbackCoords = await getLocationViaTelegram();
					} else {
						throw new Error("Резервный метод недоступен");
					}

					onSuccess(fallbackCoords);
				} catch {
					// Возвращаем исходную ошибку, если резервный метод тоже не сработал
					onError?.(errorMessage);
				}
			} else {
				onError?.(errorMessage);
			}
		} finally {
			setLoading(false);
		}
	};

	return {
		requestLocation,
		loading,
		// Дополнительная информация для отладки
		availableMethods: {
			navigator: isNavigatorSupported,
			telegram: isTelegramSupported,
		},
	};
}
