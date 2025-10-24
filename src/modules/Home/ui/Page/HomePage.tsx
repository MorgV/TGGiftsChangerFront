import React, { useState, useEffect } from "react";

export const HomePage = () => {
	const defaultColors = {
		textPrimary: "#e0e6ff",
		textSecondary: "#8fa3cc",
		textSecondary2: "#6e84b7",
		textInverse: "#1e293b",
		textBrand: "#2b8af6",
		baseBackground: "#0f1724",
		genericPrimary: "#fff",
		genericSecondary: "#f7f3ff",
		statusSuccess: "#2ecc71",
		statusError: "#e74c3c",
		statusWarning: "#f1c40f",
		cardBackground: "#1a2536",
		inputBackground: "#0f1724",
		border: "#6e84b7",
	};

	const defaultFont = "Inter Text Medium";

	const [fontFamily, setFontFamily] = useState(defaultFont);
	const [inputFont, setInputFont] = useState("");
	const [colors, setColors] = useState(defaultColors);

	// Подгрузка Google Fonts
	useEffect(() => {
		if (!inputFont) return;

		const linkId = "dynamic-google-font";
		let link = document.getElementById(linkId) as HTMLLinkElement | null;

		if (!link) {
			link = document.createElement("link");
			link.id = linkId;
			link.rel = "stylesheet";
			document.head.appendChild(link);
		}
		link.href = `https://fonts.googleapis.com/css2?family=${inputFont.replace(/ /g, "+")}&display=swap`;

		setFontFamily(inputFont);
	}, [inputFont]);

	// Сброс к дефолтным настройкам
	const resetDefaults = () => {
		setColors(defaultColors);
		setFontFamily(defaultFont);
		setInputFont("");
	};

	return (
		<div
			style={{
				backgroundColor: colors.baseBackground,
				color: colors.textPrimary,
				minHeight: "100vh",
				padding: "20px",
				fontFamily,
				transition: "all 0.3s ease",
			}}
		>
			{/* Инпут для смены шрифта */}
			<div style={{ marginBottom: "20px" }}>
				<input
					type="text"
					placeholder="Введите название Google Font"
					value={inputFont}
					onChange={(e) => setInputFont(e.target.value)}
					style={{
						padding: "10px",
						borderRadius: "6px",
						border: `1px solid ${colors.border}`,
						backgroundColor: colors.inputBackground,
						color: colors.textPrimary,
						width: "100%",
						marginBottom: "5px",
					}}
				/>
				<p style={{ fontSize: "12px", color: colors.textSecondary2 }}>
					Пример: Roboto, Open Sans, Lato —{" "}
					<a
						href="https://fonts.google.com/"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: colors.textBrand, textDecoration: "underline" }}
					>
						Посмотреть шрифты на Google Fonts
					</a>
				</p>
				<button
					onClick={resetDefaults}
					style={{
						marginTop: "10px",
						padding: "8px 16px",
						borderRadius: "6px",
						border: "none",
						backgroundColor: colors.textBrand,
						color: "#fff",
						cursor: "pointer",
					}}
				>
					Сбросить к дефолтным
				</button>
			</div>

			{/* Цветовые инпуты */}
			<div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "30px" }}>
				{Object.entries(colors).map(([key, value]) => (
					<div
						key={key}
						style={{ display: "flex", flexDirection: "column", width: "150px" }}
					>
						<label style={{ fontSize: "12px", color: colors.textSecondary2 }}>{key}</label>
						<input
							type="color"
							value={value}
							onChange={(e) => setColors({ ...colors, [key]: e.target.value })}
						/>
					</div>
				))}
			</div>

			<h1 style={{ color: colors.textPrimary, ...getFontStyle("title", fontFamily) }}>Заголовок (Title)</h1>
			<h2 style={{ color: colors.textBrand, ...getFontStyle("header", fontFamily) }}>
				Header / Брендовый акцент
			</h2>

			{/* Тексты */}
			<div style={{ marginTop: "20px" }}>
				<p style={{ color: colors.textPrimary, ...getFontStyle("large", fontFamily) }}>Primary</p>
				<p style={{ color: colors.textSecondary, ...getFontStyle("medium", fontFamily) }}>Secondary</p>
				<p style={{ color: colors.textSecondary2, ...getFontStyle("small", fontFamily) }}>Secondary 2</p>
				<p style={{ color: colors.textInverse, ...getFontStyle("small-2", fontFamily) }}>Inverse</p>
				<p style={{ color: colors.genericPrimary, ...getFontStyle("small-2", fontFamily) }}>Generic primary</p>
				<p style={{ color: colors.genericSecondary, ...getFontStyle("small-2", fontFamily) }}>
					Generic secondary
				</p>
			</div>

			{/* Статусы */}
			<div style={{ marginTop: "30px" }}>
				<div
					style={{
						backgroundColor: colors.statusSuccess,
						color: "#fff",
						padding: "10px",
						borderRadius: "6px",
						marginBottom: "10px",
					}}
				>
					Success
				</div>
				<div
					style={{
						backgroundColor: colors.statusError,
						color: "#fff",
						padding: "10px",
						borderRadius: "6px",
						marginBottom: "10px",
					}}
				>
					Error
				</div>
				<div
					style={{
						backgroundColor: colors.statusWarning,
						color: "#fff",
						padding: "10px",
						borderRadius: "6px",
						marginBottom: "10px",
					}}
				>
					Warning
				</div>
			</div>

			{/* Кнопки */}
			<div style={{ marginTop: "30px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
				<button style={buttonStyle(colors.textBrand, fontFamily)}>Брендовая кнопка</button>
				<button style={buttonStyle(colors.statusSuccess, fontFamily)}>Успех</button>
				<button style={buttonStyle(colors.statusError, fontFamily)}>Ошибка</button>
				<button style={buttonStyle(colors.statusWarning, fontFamily)}>Предупреждение</button>
			</div>

			{/* Инпуты */}
			<div style={{ marginTop: "30px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
				<input
					placeholder="Имя пользователя"
					style={inputStyle(colors, fontFamily)}
				/>
				<input
					placeholder="Сумма подарка"
					style={inputStyle(colors, fontFamily)}
				/>
			</div>

			{/* Карточки */}
			<div
				style={{
					marginTop: "40px",
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
					gap: "20px",
				}}
			>
				{[1, 2, 3].map((gift) => (
					<div
						key={gift}
						style={{
							backgroundColor: colors.cardBackground,
							color: colors.textPrimary,
							padding: "15px",
							borderRadius: "10px",
							fontFamily,
						}}
					>
						<h3 style={{ margin: "0 0 10px 0", ...getFontStyle("header", fontFamily) }}>Подарок {gift}</h3>
						<p style={{ margin: 0, ...getFontStyle("medium", fontFamily) }}>
							Описание подарка и условия обмена.
						</p>
					</div>
				))}
			</div>
		</div>
	);
};

// Вспомогательные функции
const getFontStyle = (type: string, fontFamily?: string) => {
	switch (type) {
		case "title":
			return { fontWeight: 400, fontSize: "42px", lineHeight: "50px", fontFamily };
		case "header":
			return { fontWeight: 600, fontSize: "28px", lineHeight: "34px", fontFamily };
		case "large":
			return { fontWeight: 500, fontSize: "16px", lineHeight: "20px", fontFamily };
		case "medium":
			return { fontWeight: 400, fontSize: "14px", lineHeight: "21px", fontFamily };
		case "small":
			return { fontWeight: 500, fontSize: "12px", lineHeight: "14px", fontFamily };
		case "small-2":
			return { fontWeight: 500, fontSize: "10px", lineHeight: "12px", fontFamily };
		default:
			return { fontFamily };
	}
};

const buttonStyle = (bgColor: string, fontFamily?: string) => ({
	backgroundColor: bgColor,
	color: "#fff",
	border: "none",
	padding: "10px 20px",
	borderRadius: "6px",
	cursor: "pointer",
	fontFamily,
});

const inputStyle = (colors: any, fontFamily?: string) => ({
	backgroundColor: colors.inputBackground,
	border: `1px solid ${colors.border}`,
	color: colors.textPrimary,
	padding: "10px",
	borderRadius: "6px",
	fontFamily,
});
