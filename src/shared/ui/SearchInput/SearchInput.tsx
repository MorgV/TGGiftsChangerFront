import { FiSearch } from "react-icons/fi";
import styles from "./SearchInput.module.css";
import { type FC, type InputHTMLAttributes } from "react";
import { Input } from "../Input/Input";

type SearchInputProps = InputHTMLAttributes<HTMLInputElement>;

export const SearchInput: FC<SearchInputProps> = (props) => {
	return (
		<div className={styles.searchWrapper}>
			<FiSearch
				className={styles.icon}
				size={18}
			/>
			<Input
				{...props}
				className={styles.input}
			/>
		</div>
	);
};
