import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { Button } from "../Button/Button";
import styles from "./Modal.module.css";

type ModalAction = {
	label: string;
	variant?: "primary" | "secondary";
	onClick?: () => void;
	textSize?: "small" | "medium" | "large";
};

type ModalProps = {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
	actions?: ModalAction[]; // 👈 список кнопок снизу
};

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, actions }) => {
	const [isClosing, setIsClosing] = useState(false);

	useEffect(() => {
		if (!isOpen) setIsClosing(false);
	}, [isOpen]);

	if (!isOpen) return null;

	const handleClose = () => {
		setIsClosing(true);
		setTimeout(() => {
			onClose();
			setIsClosing(false);
		}, 300);
	};

	const handleActionClick = (action?: () => void) => {
		if (action) action(); // выполнить внешний обработчик
		handleClose(); // потом закрыть модалку с анимацией
	};

	return createPortal(
		<div
			className={styles.overlay}
			onClick={handleClose}
		>
			<div
				className={`${styles.content} ${isClosing ? styles.closing : ""}`}
				onClick={(e) => e.stopPropagation()}
			>
				<button
					className={styles.closeButton}
					onClick={handleClose}
				>
					<IoClose
						size={28}
						color="fff"
					/>
				</button>

				<div className={styles.body}>{children}</div>

				{actions && actions.length > 0 && (
					<div className={styles.footer}>
						{actions.map((action, idx) => (
							<Button
								key={idx}
								label={action.label}
								variant={action.variant ?? "secondary"}
								textSize={action.textSize ?? "large"}
								onClick={() => handleActionClick(action.onClick)}
							/>
						))}
					</div>
				)}
			</div>
		</div>,
		document.body,
	);
};
