import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { NuqsAdapter } from "nuqs/adapters/react";
import { App } from "./App";

const queryClient = new QueryClient();
const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Root element not found");
}

createRoot(rootElement).render(
	<QueryClientProvider client={queryClient}>
		<StrictMode>
			<NuqsAdapter>
				<App />
			</NuqsAdapter>
		</StrictMode>
		<ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
	</QueryClientProvider>,
);
