import { useStartContentGeneration } from "../queries/useStartContentGeneration.ts";
import { useGetContentText } from "../queries/useGetContentText.ts";
import { useGetContentImages } from "../queries/useGetContentImages.ts";
import { useEffect, useRef } from "react";
import { useLaunchParams } from "@telegram-apps/sdk-react";
import type { Coords } from "../../../../shared/types";
import type { Scenario } from "../types/index.ts";
import { useGetContentWhySuchAdvice } from "../queries/useGetContentWhySuchAdvice.ts";

export const useGetContent = (selectedTab?: Scenario, coords?: Coords) => {
	const telegramId = useLaunchParams(true).tgWebAppData?.user?.id;
	const { data: startedData, isError, isSuccess, mutate: startJob } = useStartContentGeneration();

	const {
		isLoadingCompleted: isLoadingImagesCompleted,
		isLoadingFailed: isLoadingImagesFailed,
		data: images,
	} = useGetContentImages(startedData?.jobId);

	const {
		isLoadingCompleted: isLoadingWhySuchAdviceCompleted,
		isLoadingFailed: isLoadingWhySuchAdviceFailed,
		data: urlWhySuchAdvice,
	} = useGetContentWhySuchAdvice(startedData?.jobId);

	const {
		isLoadingCompleted: isLoadingTextCompleted,
		isLoadingFailed: isLoadingTextFailed,
		data: text,
	} = useGetContentText(startedData?.jobId);

	const citiesByCoordsRef = useRef<Record<string, string>>({});
	const coordsKey = coords ? `${coords.latitude},${coords.longitude}` : "";

	useEffect(() => {
		if (startedData?.weatherData?.city && coordsKey) {
			citiesByCoordsRef.current[coordsKey] = startedData.weatherData.city;
		}
	}, [startedData?.weatherData?.city, coordsKey]);

	useEffect(() => {
		// ToDo: Обработать отсутствие telegramId
		if (selectedTab && coords) {
			startJob({
				telegramId: telegramId!,
				scenario: selectedTab,
				...coords,
			});
		}
		// логика перефетча завязана только на аргументах
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedTab, coords]);

	return {
		images: {
			isLoaded: isLoadingImagesCompleted,
			isError: isError || isLoadingImagesFailed,
			data: images,
		},

		advice: {
			isLoaded: isLoadingTextCompleted,
			isError: isError || isLoadingTextFailed,
			data: text,
		},

		whySuchAdvice: {
			isLoaded: isLoadingWhySuchAdviceCompleted,
			isError: isError || isLoadingWhySuchAdviceFailed,
			data: urlWhySuchAdvice,
		},

		weather: {
			isLoaded: isSuccess,
			isError: isError,
			data: startedData?.weatherData,
		},

		city: {
			isLoading: Boolean(!isSuccess && coords),
			isError: isError,
			data: coords ? (citiesByCoordsRef.current[coordsKey] ?? startedData?.weatherData.city) : undefined,
		},
	};
};
