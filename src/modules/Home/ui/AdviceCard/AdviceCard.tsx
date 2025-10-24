// AdviceCard.tsx
import { Icon } from "../../../../shared/ui/Icon/Icon";
import { Skeleton } from "../../../../shared/ui/Skeleton/Skeleton";
import { Text } from "../../../../shared/ui/Text/Text";
import styles from "./AdviceCard.module.css";
import Markdown from "react-markdown";
import { useMemo } from "react";

type AdviceCardProps = {
	text?: string;
	isLoaded?: boolean;
	isError?: boolean;
};

export function AdviceCard(props: AdviceCardProps) {
	const { text, isLoaded, isError } = props;
	const today = useMemo(() => new Date().toLocaleDateString("ru", { day: "2-digit", month: "long" }), []);

	if (!isLoaded && !isError) {
		return (
			<Skeleton
				className={styles.skeletonWeatherDetails}
				data-testid={"advice-card-skeleton"}
			/>
		);
	}

	return (
		<div
			className={styles.details}
			data-testid={"advice-card"}
		>
			<div className={styles.detailsTitle}>
				<div className={styles.detailsTitleText}>
					<Icon
						src={isError ? "/images/sadSmile.svg" : "/images/weather/sun.svg"}
						size={20}
						alt="Иконка дня"
					/>
					<Text
						as={"h2"}
						variant="large"
					>
						Совет на день
					</Text>
				</div>
				<Text
					color="secondary"
					variant="small-2"
					data-testid={"advice-card-text"}
				>
					{today}
				</Text>
			</div>
			{isError ? (
				<div className={styles.errorWrapper}>
					<Icon
						src={isError ? "/images/sadSmile.svg" : "/images/weather/sun.svg"}
						alt={"Грустный смайлик"}
						size={68}
					/>
					<Text color="secondary-2">Ничего не нашлось. Попробуй обновить страницу</Text>
				</div>
			) : (
				<Markdown>{text}</Markdown>
			)}
		</div>
	);
}
