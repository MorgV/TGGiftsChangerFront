import { useState, type ChangeEvent } from "react";
import { Modal } from "../Modal/Modal";
import { SiTon } from "react-icons/si";
import { Checkbox } from "../Checkbox/Checkbox";
import { OptionRow } from "../OptionRow/OptionRow";
import { Text } from "../Text/Text";
import { SearchInput } from "../SearchInput/SearchInput";

interface Option {
	id: number;
	name: string;
	image: string;
	price: number;
}

type SelectorModalProps = {
	isOpen: boolean;
	label: string;
	options: Option[];
	initialSelected: Option[];
	onClose: () => void;
	onConfirm: (selected: Option[]) => void;
};

export const SelectorModal: React.FC<SelectorModalProps> = ({
	isOpen,
	label,
	options,
	initialSelected,
	onClose,
	onConfirm,
}) => {
	const [selected, setSelected] = useState<Option[]>(initialSelected);
	const [searchTerm, setSearchTerm] = useState("");

	const toggleSelect = (option: Option) => {
		setSelected((prev) =>
			prev.some((item) => item.id === option.id)
				? prev.filter((item) => item.id !== option.id)
				: [...prev, option],
		);
	};

	const handleConfirm = () => {
		onConfirm(selected);
		setSearchTerm("");
	};

	const handleClearAll = () => {
		setSelected([]);
		setSearchTerm("");
		onConfirm([]);
	};

	const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
		setSearchTerm(e.target.value);
	};

	// Фильтруем список по названию
	const filteredOptions = options.filter((option) => option.name.toLowerCase().includes(searchTerm.toLowerCase()));

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			actions={[
				{
					label: "Close",
					variant: "secondary",
					onClick: handleConfirm,
				},
				{
					label: "Clear all",
					variant: "secondary",
					onClick: handleClearAll,
				},
			]}
		>
			<Text
				style={{ width: "100%" }}
				as="p"
				variant="header"
			>
				{label}
			</Text>

			<Text
				style={{ width: "100%", marginTop: "5px", marginBottom: "15px" }}
				as="p"
				variant="large"
				color="secondary-2"
			>
				Select one or more
			</Text>

			<SearchInput
				placeholder={`Search by ${label}`}
				value={searchTerm}
				onChange={handleSearchChange}
			/>

			<div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: "10px" }}>
				{filteredOptions.map((option) => {
					const isActive = selected.some((item) => item.id === option.id);
					return (
						<OptionRow
							key={option.id}
							active={isActive}
							onClick={() => toggleSelect(option)}
						>
							<Checkbox checked={isActive} />
							<img
								src={option.image}
								alt={option.name}
								width={40}
								height={40}
								style={{ borderRadius: 6 }}
							/>
							<Text
								variant="large"
								color="primary"
								style={{ flexGrow: 1 }}
							>
								{option.name}
							</Text>
							<div
								style={{
									display: "flex",
									flexDirection: "column",
									alignItems: "flex-end",
									gap: 4,
									minWidth: 60,
								}}
							>
								<div style={{ display: "flex", alignItems: "center", gap: 4 }}>
									<Text
										variant="large"
										color="primary"
									>
										{option.price?.toFixed(2) ?? "—"}
									</Text>
									<SiTon size={20} />
								</div>
								<Text
									variant="small"
									color="secondary-2"
								>
									Floor price
								</Text>
							</div>
						</OptionRow>
					);
				})}

				{/* Показываем сообщение, если ничего не найдено */}
				{filteredOptions.length === 0 && (
					<Text
						style={{ textAlign: "center", marginTop: 12 }}
						variant="medium"
						color="secondary-2"
					>
						No results found
					</Text>
				)}
			</div>
		</Modal>
	);
};
