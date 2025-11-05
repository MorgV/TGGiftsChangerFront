import { useState } from "react";
import { Selector } from "../../../../shared/ui/Selector/Selector";
import { SearchInput } from "../../../../shared/ui/SearchInput/SearchInput";
import { OptionRow } from "../../../../shared/ui/OptionRow/OptionRow";
import { Text } from "../../../../shared/ui/Text/Text";
import { SiTon } from "react-icons/si";
import styles from "./MiGiftsPage.module.css";

const gifts = [
	{
		id: 1,
		title: "Подарок 1",
		description: "#11123112",
		img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1CFM-547LvGRFezlj1vMnnHQEqp5sRYhB1g&s",
	},
	{
		id: 2,
		title: "Подарок 2",
		description: "#2",
		img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1CFM-547LvGRFezlj1vMnnHQEqp5sRYhB1g&s",
		price: 1.21,
	},
	{
		id: 3,
		title: "Подарок 3",
		description: "#10",
		img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1CFM-547LvGRFezlj1vMnnHQEqp5sRYhB1g&s",
		price: 2.23,
	},
	{
		id: 4,
		title: "Подарок 4",
		description: "#123",
		img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1CFM-547LvGRFezlj1vMnnHQEqp5sRYhB1g&s",
		price: 1.23,
	},
];

export const MiGiftsPage = () => {
	const [search, setSearch] = useState("");

	const filteredGifts = gifts.filter((gift) => gift.id.toString().includes(search));

	return (
		<div className={styles.container}>
			<Text
				as="h1"
				color="brand"
				fontSize="40px"
				className={styles.title}
			>
				My Gifts
			</Text>
			{/* Верхняя панель с селекторами */}
			<div className={styles.topBar}>
				<Selector
					label="Collection"
					key="Collection"
				/>
				<Selector
					label="Model"
					key="Model"
				/>
				<Selector
					label="Back"
					key="Back"
				/>
			</div>
			{/* Панель поиска (всегда видна) */}
			<div className={styles.panel}>
				<div className={styles.searchWrapper}>
					<SearchInput
						placeholder="Search by id"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
				</div>
			</div>
			{/* Список подарков */}
			<div className={styles.list}>
				{filteredGifts.map((gift) => (
					<OptionRow
						key={gift.id}
						className={styles.optionRow}
						onClick={() => console.log(gift.id)}
					>
						<img
							src={gift.img}
							alt={gift.title}
							width={50}
							height={50}
							className={styles.giftImage}
						/>
						<div className={styles.giftInfo}>
							<Text
								variant="large"
								color="primary"
							>
								{gift.title}
							</Text>
							<Text
								variant="small"
								color="secondary-2"
							>
								{gift.description}
							</Text>
						</div>
						{gift.price !== undefined && (
							<div className={styles.priceWrapper}>
								<Text
									variant="large"
									color="primary"
								>
									{gift.price.toFixed(2)}
								</Text>
								<SiTon size={20} />
							</div>
						)}
					</OptionRow>
				))}
			</div>
		</div>
	);
};
