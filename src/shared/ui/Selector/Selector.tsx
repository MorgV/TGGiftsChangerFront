import { useState } from "react";
import { SelectorModal } from "./SelectorModal";
import { Text } from "../Text/Text";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import styles from "./Selector.module.css";

interface Option {
	id: number;
	name: string;
	image: string;
	price: number;
}

interface SelectorProps {
	label: "Collection" | "Model" | "Back";
}

export const Selector: React.FC<SelectorProps> = ({ label }) => {
	const [selected, setSelected] = useState<Option[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);

	// временные данные
	const options: Option[] = [
		{
			id: 1,
			name: `B-Day Candle`,
			image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1CFM-547LvGRFezlj1vMnnHQEqp5sRYhB1g&s",
			price: 1.42,
		},
		{
			id: 2,
			name: `${label} 2`,
			image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1CFM-547LvGRFezlj1vMnnHQEqp5sRYhB1g&s",
			price: 2.15,
		},
		{ id: 3, name: `${label} 3`, image: "https://picsum.photos/seed/collection1/300", price: 0.98 },
	];

	return (
		<div className={styles.selector}>
			<div
				className={styles.button}
				onClick={() => setIsModalOpen(true)}
			>
				<div className={styles.labelBlock}>
					<Text
						variant="medium"
						className={styles.ellipsis}
					>
						{label}
					</Text>
					<Text
						variant="small"
						color="secondary"
						className={styles.ellipsis}
					>
						{selected.length === 0 ? "All" : `${selected.length} selected`}
					</Text>
				</div>

				<div className={styles.arrows}>
					<IoChevronUp size={14} />
					<IoChevronDown size={14} />
				</div>
			</div>

			<SelectorModal
				isOpen={isModalOpen}
				label={label}
				options={options}
				initialSelected={selected}
				onClose={() => setIsModalOpen(false)}
				onConfirm={setSelected}
			/>
		</div>
	);
};
