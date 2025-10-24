import { useState } from "react";
import { GeoRequestCard } from "../GeoRequestCard/GeoRequestCard";
import { HomeCard } from "../HomeCard/HomeCard";
import ImagesGrid from "../ImagesGrid/ImagesGrid.tsx";
import { Tabs } from "../Tabs/Tabs";
import { AdviceCard } from "../AdviceCard/AdviceCard.tsx";
import { WeatherInfo } from "../WeatherInfo/WeatherInfo";
import styles from "./HomePage.module.css";
import { usePersistState } from "../../../../shared/hooks/usePersistState.ts";
import type { Coords } from "../../../../shared/types";
import { COORD_STORAGE_KEY, SCENARIO_STORAGE_KEY } from "../../model/consts/index.ts";
import { useGetContent } from "../../model/useCases/useGetContent.ts";
import type { Scenario } from "../../model/types";
import { WhySuchAdvice } from "../WhySuchAdvice/WhySuchAdvice.tsx";

export function HomePage() {
	const [coords, setCoords] = usePersistState<Coords | null>(null, COORD_STORAGE_KEY);
	const [hasError, setHasError] = useState(false);
	const [selectedTab, setSelectedTab] = usePersistState<Scenario | null>(null, SCENARIO_STORAGE_KEY);

	const { advice, whySuchAdvice, images, weather, city } = useGetContent(selectedTab, coords);

	const handleFetchCity = (lat: number, lon: number, isError: boolean) => {
		if (!isError) {
			setCoords({ latitude: lat, longitude: lon });
		}
		if (!selectedTab) {
			setSelectedTab("regular");
		}
		setHasError(isError);
	};

	const handleClear = () => {
		setCoords(null);
		setHasError(false);
	};

	const handleTabChange = (tab: string) => {
		setSelectedTab(tab);
	};

	let content;

	if (!coords) {
		content = (
			<div className={styles.homePageWrapper}>
				<GeoRequestCard
					handleFetchCity={handleFetchCity}
					hasError={hasError}
				/>
			</div>
		);
	} else {
		content = (
			<>
				<ImagesGrid
					isLoaded={images.isLoaded}
					isError={images.isError}
					images={images.data}
				/>

				<WhySuchAdvice
					isLoaded={whySuchAdvice.isLoaded}
					isError={whySuchAdvice.isError}
					imgSrc={whySuchAdvice.data}
				/>

				<WeatherInfo
					isLoaded={weather.isLoaded}
					isError={weather.isError}
					weatherData={weather.data}
				/>

				<AdviceCard
					isLoaded={advice.isLoaded}
					isError={advice.isError}
					text={advice.data}
				/>
			</>
		);
	}

	return (
		<div className={styles.homePageWrapper}>
			<HomeCard
				city={city.data || ""}
				handleFetchCity={handleFetchCity}
				isLoading={city.isLoading}
				onClear={handleClear}
			/>
			<Tabs
				selectedTab={selectedTab}
				onTabChange={handleTabChange}
			/>
			{content}
		</div>
	);
}
