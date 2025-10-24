import { Card } from "../../../../shared/ui/Card/Card";
import { Icon } from "../../../../shared/ui/Icon/Icon";
import { Skeleton } from "../../../../shared/ui/Skeleton/Skeleton";
import { Text } from "../../../../shared/ui/Text/Text";
import styles from "./WhySuchAdvice.module.css";
import LazyImage from "../../../../shared/ui/LazyImage/LazyImage.tsx";
import { useState } from "react";

type WhySuchAdviceProps = {
	imgSrc?: string;
	isLoaded?: boolean;
	isError?: boolean;
};

export function WhySuchAdvice(props: WhySuchAdviceProps) {
	const { isError, isLoaded, imgSrc } = props;
	const [isOpen, setIsOpen] = useState(false);

	if (isError) {
		return null;
	}

	return (
		<Card
			className={styles.cardAdviceWrapper}
			data-testid={"why-advice-card"}
		>
			<details
				data-testid={"why-advice-card-details"}
				onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
			>
				<summary>
					<div className={styles.cardAdviceSummaryGroup}>
						<Icon src="/images/camera.svg" />
						<div className={styles.cardAdviceText}>
							<Text
								as="h2"
								variant="large"
							>
								Почему такой совет?
							</Text>
							<Text
								as="p"
								color="secondary"
								variant="medium"
								lineHeight="small"
								fontFamily="title"
							>
								Как одеты люди сейчас
							</Text>
						</div>
					</div>
					<div className={styles.wrapper}>
						<Icon
							src="/images/arrowDown.svg"
							size={15}
						/>
					</div>
				</summary>

				<Card className={styles.cardAdviceImg}>
					{isLoaded && isOpen ? (
						<LazyImage
							src={imgSrc}
							alt="Как одеты люди"
						/>
					) : (
						<Skeleton
							className={styles.skeletonCardAdvice}
							data-testid={"why-advice-card-skeleton"}
						/>
					)}
				</Card>
			</details>
		</Card>
	);
}
