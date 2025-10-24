// // Tabs.tsx
// import { memo } from "react";
// import { Tab } from "../../../../shared/ui/Tab/Tab";
// import styles from "./Tabs.module.css";
// import { type Scenario } from "../../model/types";

// const tabs: Scenario[] = ["regular", "sport", "office", "party"];

// const tabsLabels: Record<Scenario, string> = {
// 	regular: "На каждый день",
// 	office: "Офис",
// 	party: "Нарядно",
// 	sport: "Спортивно",
// };

// type TabsProps = {
// 	selectedTab: string;
// 	onTabChange: (value: Scenario) => void;
// };

// export const Tabs = memo(function Tabs({ selectedTab, onTabChange }: TabsProps) {
// 	return (
// 		<div className={styles.tabs}>
// 			{tabs.map((scenario) => (
// 				<Tab
// 					key={scenario}
// 					text={tabsLabels[scenario]}
// 					value={scenario}
// 					isActive={selectedTab === scenario}
// 					onClick={onTabChange}
// 				/>
// 			))}
// 		</div>
// 	);
// });
