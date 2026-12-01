import { TanStackDevtools } from "@tanstack/react-devtools";
import {
	createRootRoute,
	HeadContent,
	Link,
	Scripts,
	useParams,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { themeScript } from "#/components/theme-toggle";
import { copy } from "#/content/site";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ name: "theme-color", content: "#f4f6f9" },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{
				rel: "alternate",
				type: "text/plain",
				href: "/llms.txt",
				title: "llms.txt",
			},
		],
		scripts: [{ children: themeScript }],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	const { lang } = useParams({ strict: false });
	return (
		<html lang={lang === "tr" ? "tr" : "en"} suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<TanStackDevtools
					config={{ position: "bottom-right" }}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}

function NotFound() {
	const t = copy.en;
	return (
		<main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-5 sm:px-8">
			<h1 className="text-5xl font-[760] tracking-[-0.04em] text-ink">404</h1>
			<p className="mt-4 text-lg text-ink-soft">{t.notFound}</p>
			<Link
				to="/{-$lang}"
				params={{ lang: undefined }}
				className="ink-link mt-6 self-start"
			>
				{t.home}
			</Link>
		</main>
	);
}
