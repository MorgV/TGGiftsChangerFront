import { memo } from "react";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { Text } from "../Text/Text";
import styles from "./Tab.module.css";
import classNames from "classnames";

type TabProps<T> = {
	icon?: string;
	text: string;
	value: T;
	isActive: boolean;
	onClick: (value: T) => void;
};

function TabInner<T>(props: TabProps<T>) {
	const { icon, text, isActive, onClick, value } = props;

	function handleClick() {
		onClick(value);
	}

	return (
		<Button
			onClick={handleClick}
			variant="primary"
			className={classNames(styles.tab, {
				[styles.active]: isActive,
			})}
			data-testid={`tab-${text}-button`}
		>
			{icon && (
				<Icon
					src={icon}
					alt={`${text} icon`}
					className={styles.tabIcon}
				/>
			)}
			<Text
				as="span"
				variant="large"
				fontFamily="title"
				className={styles.tabText}
				data-testid={`tab-${text}-text`}
			>
				{text}
			</Text>
		</Button>
	);
}

export const Tab = memo(TabInner) as <T>(props: TabProps<T>) => ReturnType<typeof TabInner>;
