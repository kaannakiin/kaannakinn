import { Star } from "lucide-react";
import { ContributionGraph } from "#/components/contribution-graph";
import {
	apps,
	copy,
	type Locale,
	type Project,
	projectGroups,
	site,
} from "#/content/site";
import type { GithubData, RepoStats } from "#/lib/github";

export function HumanView({
	locale,
	github,
}: {
	locale: Locale;
	github: GithubData;
}) {
	const t = copy[locale];

	return (
		<>
			<section className="pt-12 pb-20 sm:pt-20">
				<img
					src={site.avatar}
					alt=""
					width={96}
					height={96}
					className="mb-8 size-20 rounded-full bg-muted ring-1 ring-rule sm:size-24"
				/>
				<h1 className="text-[clamp(3.25rem,13vw,7rem)] leading-[0.88] font-[760] tracking-[-0.05em] text-ink">
					{site.name}
				</h1>
				<p className="mt-8 text-xl font-medium tracking-tight text-ink sm:text-2xl">
					{site.role[locale]}
				</p>
				<p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
					{site.bio[locale]}
				</p>
				<ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg">
					{site.contact.map((link) => (
						<li key={link.label}>
							<a className="ink-link" href={link.href}>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</section>

			{github.contributions && (
				<section aria-labelledby="activity" className="pb-20">
					<h2
						id="activity"
						className="mb-6 text-2xl font-semibold tracking-tight text-ink"
					>
						{t.activity}
					</h2>
					<ContributionGraph data={github.contributions} locale={locale} />
				</section>
			)}

			<section aria-labelledby="work" className="pb-20">
				<h2
					id="work"
					className="mb-2 text-2xl font-semibold tracking-tight text-ink"
				>
					{t.work}
				</h2>
				{projectGroups.map((group) => (
					<div
						key={group.id}
						className="grid gap-x-10 gap-y-4 border-t border-rule py-8 sm:grid-cols-[9rem_1fr]"
					>
						<h3 className="text-ink-soft">{group.title[locale]}</h3>
						<ul className="space-y-10">
							{group.projects.map((project) => (
								<ProjectItem
									key={project.id}
									project={project}
									locale={locale}
									stats={project.repo ? github.repos[project.repo] : undefined}
								/>
							))}
						</ul>
					</div>
				))}
			</section>

			<section aria-labelledby="apps" className="pb-24">
				<h2
					id="apps"
					className="text-2xl font-semibold tracking-tight text-ink"
				>
					{t.apps}
				</h2>
				<p className="mt-2 text-ink-soft">{t.appsIntro}</p>
				<ul className="mt-6 divide-y divide-rule border-y border-rule">
					{apps.map((app) => (
						<li
							key={app.name}
							className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4"
						>
							<span className="font-semibold text-ink">{app.name}</span>
							<span className="text-ink-soft">{app.summary[locale]}</span>
							<span className="ml-auto rounded-full bg-accent-wash px-2.5 py-0.5 text-sm text-accent">
								{t.inReview}
							</span>
						</li>
					))}
				</ul>
			</section>
		</>
	);
}

function ProjectItem({
	project,
	locale,
	stats,
}: {
	project: Project;
	locale: Locale;
	stats?: RepoStats;
}) {
	const t = copy[locale];
	const [primary, ...rest] = project.links;
	const updated =
		stats &&
		new Intl.DateTimeFormat(locale, {
			day: "numeric",
			month: "short",
			year: "numeric",
			timeZone: "UTC",
		}).format(new Date(stats.pushedAt));

	return (
		<li>
			<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
				<a
					href={primary.href}
					className="text-lg font-semibold tracking-tight text-ink underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent"
				>
					{project.name}
				</a>
				{project.note && (
					<span className="text-sm text-ink-soft">
						({project.note[locale]})
					</span>
				)}
				{stats && (
					<span className="ml-auto flex items-center gap-3 text-sm text-ink-soft">
						{stats.stars > 0 && (
							<span className="flex items-center gap-1">
								<Star className="size-3.5" aria-hidden />
								{stats.stars}
								<span className="sr-only">{t.stars}</span>
							</span>
						)}
						<span>
							{t.lastUpdated} {updated}
						</span>
					</span>
				)}
			</div>
			<p className="mt-2 max-w-[62ch] leading-relaxed text-ink-soft">
				{project.summary[locale]}
			</p>
			{project.packages && (
				<ul className="mt-3 flex flex-wrap gap-1.5">
					{project.packages.map((name) => (
						<li key={name}>
							<a
								href={`https://www.npmjs.com/package/${name}`}
								className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.8rem] text-ink no-underline transition-colors hover:bg-accent-wash hover:text-accent"
							>
								{name}
							</a>
						</li>
					))}
				</ul>
			)}
			<p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
				<span className="text-ink-soft">{project.stack.join(", ")}</span>
				{[primary, ...rest].map((link) => (
					<a key={link.href} href={link.href} className="ink-link">
						{link.label}
					</a>
				))}
			</p>
		</li>
	);
}
