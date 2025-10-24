import { memo } from "react";
import styles from "./CircularProgressBar.module.css";

const images = {
	low: "/images/weather/LowIndex.svg",
	average: "/images/weather/AverageIndex.svg",
	high: "/images/weather/HighIndex.svg",
};

const textPositions = {
	low: { top: "55%", left: "52%" },
	average: { top: "55%", left: "50%" },
	high: { top: "55%", left: "45%" },
};

type CircularProgressBarProps = {
	value?: number;
};

export const CircularProgressBar = memo(function CircularProgressBar({ value = 0 }: CircularProgressBarProps) {
	let src: string;
	let posKey: keyof typeof textPositions;

	if (value <= 2) {
		src = images.low;
		posKey = "low";
	} else if (value <= 5) {
		src = images.average;
		posKey = "average";
	} else {
		src = images.high;
		posKey = "high";
	}

	const { top, left } = textPositions[posKey];

	return (
		<div className={styles.container}>
			<img
				src={src}
				alt="index"
				className={styles.image}
			/>
			<p
				className={styles.valueText}
				style={{ top, left }}
			>
				{value}
			</p>
		</div>
	);
});
