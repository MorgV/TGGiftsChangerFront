import "./shared/styles/index.css";
import { init } from "@telegram-apps/sdk";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

try {
	init();
} catch {
	const { initMockTelegram } = await import("./shared/utils/telegramMock");
	initMockTelegram();
	init();
}

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
	<QueryClientProvider client={queryClient}>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</QueryClientProvider>,
);
