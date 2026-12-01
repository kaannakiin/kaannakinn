import { createServerFn } from "@tanstack/react-start";
import { projectGroups } from "#/content/site";
import type { ContributionDay } from "#/lib/contributions";

const USER = "kaannakiin";
const CACHE_SECONDS = 6 * 60 * 60;

export type Contributions = {
	total: number;
	days: ContributionDay[];
};

export type RepoStats = {
	stars: number;
	pushedAt: string;
	language: string | null;
};

export type GithubData = {
	contributions: Contributions | null;
	repos: Record<string, RepoStats>;
};

// `cf.cacheTtl` makes Cloudflare cache the subrequest at the edge, so GitHub
// sees about one request per colo every few hours instead of one per visit.
function cachedFetch(url: string, headers: Record<string, string> = {}) {
	return fetch(url, {
		headers: { "user-agent": "kaanakin.dev", ...headers },
		cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true },
	} as RequestInit);
}

// GitHub has no API for the contribution calendar without a token; the public
// fragment that renders the profile graph is the stable source everyone scrapes.
export function parseContributions(html: string): Contributions | null {
	const total = Number(
		/([\d,]+)\s+contributions?\s+in the last year/
			.exec(html)?.[1]
			?.replace(/,/g, ""),
	);
	const counts = new Map<string, number>();
	for (const [, id, text] of html.matchAll(
		/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g,
	)) {
		const n = /^(\d+) contribution/.exec(text.trim())?.[1];
		counts.set(id, n ? Number(n) : 0);
	}
	const days: ContributionDay[] = [];
	for (const [cell] of html.matchAll(/<td[^>]*data-date="[^"]+"[^>]*>/g)) {
		const date = /data-date="([\d-]+)"/.exec(cell)?.[1];
		const id = /id="([^"]+)"/.exec(cell)?.[1];
		const level = Number(/data-level="(\d)"/.exec(cell)?.[1] ?? 0);
		if (date && id) days.push({ date, level, count: counts.get(id) ?? 0 });
	}
	if (!days.length || Number.isNaN(total)) return null;
	days.sort((a, b) => a.date.localeCompare(b.date));
	return { total, days };
}

async function fetchContributions() {
	const res = await cachedFetch(
		`https://github.com/users/${USER}/contributions`,
	);
	return res.ok ? parseContributions(await res.text()) : null;
}

async function fetchRepo(fullName: string): Promise<RepoStats | null> {
	const token = process.env.GITHUB_TOKEN;
	const res = await cachedFetch(`https://api.github.com/repos/${fullName}`, {
		accept: "application/vnd.github+json",
		...(token && { authorization: `Bearer ${token}` }),
	});
	if (!res.ok) return null;
	const repo = (await res.json()) as {
		stargazers_count: number;
		pushed_at: string;
		language: string | null;
	};
	return {
		stars: repo.stargazers_count,
		pushedAt: repo.pushed_at,
		language: repo.language,
	};
}

export const getGithubData = createServerFn({ method: "GET" }).handler(
	async (): Promise<GithubData> => {
		const repoNames = projectGroups.flatMap((g) =>
			g.projects.flatMap((p) => (p.repo ? [p.repo] : [])),
		);
		const [contributions, ...repoStats] = await Promise.all([
			fetchContributions().catch(() => null),
			...repoNames.map((name) => fetchRepo(name).catch(() => null)),
		]);
		const repos: Record<string, RepoStats> = {};
		repoNames.forEach((name, i) => {
			const stats = repoStats[i];
			if (stats) repos[name] = stats;
		});
		return { contributions, repos };
	},
);
