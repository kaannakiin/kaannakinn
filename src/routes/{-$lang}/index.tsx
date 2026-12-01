import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { AgentView } from "#/components/agent-view";
import { HumanView } from "#/components/human-view";
import { SiteHeader } from "#/components/site-header";
import { copy, isLocale, type Locale, site } from "#/content/site";
import { getGithubData } from "#/lib/github";

type Search = { view?: "agent" };

export const Route = createFileRoute("/{-$lang}/")({
	validateSearch: (search: Record<string, unknown>): Search =>
		search.view === "agent" ? { view: "agent" } : {},
	beforeLoad: ({ params }) => {
		if (params.lang === "en") {
			throw redirect({ to: "/{-$lang}", params: { lang: undefined } });
		}
		if (params.lang !== undefined && !isLocale(params.lang)) {
			throw notFound();
		}
	},
	loader: () => getGithubData(),
	staleTime: 60 * 60 * 1000,
	head: ({ params }) => {
		const locale: Locale = params.lang === "tr" ? "tr" : "en";
		const url = locale === "en" ? site.url : `${site.url}/tr`;
		const description = `${site.role[locale]} ${site.bio[locale].split(". ")[0]}.`;
		return {
			meta: [
				{ title: site.name },
				{ name: "description", content: description },
				{ property: "og:type", content: "website" },
				{ property: "og:title", content: site.name },
				{ property: "og:description", content: description },
				{ property: "og:url", content: url },
				{ property: "og:locale", content: locale === "en" ? "en_US" : "tr_TR" },
				{ property: "og:image", content: `${site.url}${site.avatar}` },
				{ name: "twitter:card", content: "summary" },
			],
			links: [
				{ rel: "canonical", href: url },
				{ rel: "alternate", hrefLang: "en", href: site.url },
				{ rel: "alternate", hrefLang: "tr", href: `${site.url}/tr` },
				{ rel: "alternate", hrefLang: "x-default", href: site.url },
			],
		};
	},
	component: Home,
});

function Home() {
	const { lang } = Route.useParams();
	const { view } = Route.useSearch();
	const github = Route.useLoaderData();
	const locale: Locale = lang === "tr" ? "tr" : "en";
	const t = copy[locale];

	return (
		<div className="mx-auto max-w-3xl px-5 sm:px-8">
			<SiteHeader locale={locale} view={view ?? "human"} />
			<main>
				{view === "agent" ? (
					<AgentView locale={locale} github={github} />
				) : (
					<HumanView locale={locale} github={github} />
				)}
			</main>
			<footer className="flex flex-wrap gap-x-6 gap-y-2 border-t border-rule py-8 text-sm text-ink-soft">
				<span>
					© {new Date().getFullYear()} {site.name}
				</span>
				<a href={site.repo} className="ink-link text-ink-soft">
					{t.source}
				</a>
				<a href="/llms.txt" className="ink-link text-ink-soft">
					llms.txt
				</a>
			</footer>
		</div>
	);
}
