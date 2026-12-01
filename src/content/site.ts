import { summarize } from "#/lib/contributions";
import type { GithubData } from "#/lib/github";

export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}

type Localized = Record<Locale, string>;

export type Link = { label: string; href: string };

export type Project = {
	id: string;
	name: string;
	summary: Localized;
	stack: string[];
	links: Link[];
	repo?: string;
	packages?: string[];
	note?: Localized;
};

export type ProjectGroup = {
	id: string;
	title: Localized;
	projects: Project[];
};

export type App = {
	name: string;
	summary: Localized;
};

export const site = {
	url: "https://kaanakin.dev",
	name: "Kaan Akın",
	repo: "https://github.com/kaannakiin/kaannakinn",
	avatar: "/avatar.jpg",
	role: {
		en: "Full-stack developer working on AI.",
		tr: "Yapay zekâ üzerine çalışan full-stack geliştirici.",
	},
	bio: {
		en: "I build AI products end to end: MCP servers and agent tooling, the backends they talk to, and the web and mobile apps people use. I publish what I can as open source. On the side I write Rust for Solana infrastructure.",
		tr: "Yapay zekâ ürünlerini uçtan uca geliştiriyorum: MCP sunucuları ve agent araçları, bunların konuştuğu backend'ler ve insanların kullandığı web ve mobil uygulamalar. Paylaşabildiğim her şeyi açık kaynak yayınlıyorum. Boş zamanlarımda Solana altyapısı için Rust yazıyorum.",
	},
	contact: [
		{ label: "GitHub", href: "https://github.com/kaannakiin" },
		{ label: "LinkedIn", href: "https://www.linkedin.com/in/kaannakiin/" },
		{ label: "hello@kaanakin.dev", href: "mailto:hello@kaanakin.dev" },
	] satisfies Link[],
} as const;

export const projectGroups: ProjectGroup[] = [
	{
		id: "ai",
		title: { en: "AI and MCP", tr: "Yapay zekâ ve MCP" },
		projects: [
			{
				id: "sezzlee-mcp",
				repo: "sezzlee/mcp",
				name: "Sezzlee MCP",
				summary: {
					en: "Swagger for agents. Turns an HTTP backend, spreadsheets, PDFs and XML into tools an AI agent can find and call over the Model Context Protocol. Inside a NestJS app, every agent call goes through the backend's own auth and validation.",
					tr: "Ajanlar için Swagger. Bir HTTP backend'i, tabloları, PDF ve XML dosyalarını yapay zekâ ajanının Model Context Protocol üzerinden bulup çağırabileceği araçlara dönüştürür. NestJS içinde her ajan çağrısı backend'in kendi yetkilendirme ve doğrulamasından geçer.",
				},
				stack: ["TypeScript", "MCP", "NestJS"],
				links: [
					{ label: "GitHub", href: "https://github.com/sezzlee/mcp" },
					{ label: "Docs", href: "https://docs.sezzlee.app" },
					{ label: "npm", href: "https://www.npmjs.com/org/sezzlee" },
				],
				packages: [
					"@sezzlee/sdk-nestjs",
					"@sezzlee/openapi-mcp",
					"@sezzlee/excel-mcp",
					"@sezzlee/pdf-mcp",
					"@sezzlee/xml-mcp",
					"@sezzlee/llm-mcp",
				],
			},
			{
				id: "sezzlee-connector",
				repo: "sezzlee/database-connector",
				name: "Sezzlee database connector",
				summary: {
					en: "Runs read-only SQL against SQL Server and PostgreSQL inside your network. It only makes outbound HTTPS calls, database passwords are sealed in the browser to the connector's own key, and every release is a signed single file.",
					tr: "Ağınızın içindeki SQL Server ve PostgreSQL veritabanlarında salt okunur sorgu çalıştırır. Yalnızca dışarıya HTTPS bağlantısı açar, veritabanı şifreleri tarayıcıda connector'ın kendi anahtarıyla mühürlenir ve her sürüm imzalı tek bir dosyadır.",
				},
				stack: ["TypeScript", "Node.js"],
				links: [
					{
						label: "GitHub",
						href: "https://github.com/sezzlee/database-connector",
					},
				],
			},
		],
	},
	{
		id: "tools",
		title: { en: "Tools", tr: "Araçlar" },
		projects: [
			{
				id: "zod-monaco",
				repo: "kaannakiin/zod-monaco",
				name: "zod-monaco",
				summary: {
					en: "A Monaco JSON editor driven by Zod v4. People edit plain JSON while the schema supplies validation, hover docs and completions.",
					tr: "Zod v4 ile çalışan bir Monaco JSON editörü. Kullanıcı düz JSON düzenler, doğrulama, açıklamalar ve otomatik tamamlama şemadan gelir.",
				},
				stack: ["TypeScript", "Zod", "Monaco"],
				links: [
					{ label: "GitHub", href: "https://github.com/kaannakiin/zod-monaco" },
				],
			},
			{
				id: "face-veil",
				repo: "kaannakiin/face-veil",
				name: "Face Veil",
				summary: {
					en: "A Chrome extension that learns a face from your own photos and hides matching images while you browse. Everything runs on your machine: no accounts, no uploads, no telemetry.",
					tr: "Kendi fotoğraflarından bir yüzü öğrenip gezinirken eşleşen görselleri gizleyen Chrome eklentisi. Her şey cihazında çalışır: hesap yok, yükleme yok, telemetri yok.",
				},
				stack: ["JavaScript", "Chrome extension"],
				links: [
					{ label: "GitHub", href: "https://github.com/kaannakiin/face-veil" },
				],
				note: { en: "Experimental", tr: "Deneysel" },
			},
		],
	},
	{
		id: "solana",
		title: { en: "Solana", tr: "Solana" },
		projects: [
			{
				id: "deshred",
				repo: "kaannakiin/deshred-dist",
				name: "deshred",
				summary: {
					en: "Rebuilds Solana transactions from raw shred traffic while the block is still being assembled, and reports which swaps are about to hit which pools across ten DEXes. Ships as a Jito-compatible gRPC stream.",
					tr: "Solana işlemlerini blok henüz oluşturulurken ham shred trafiğinden yeniden kurar ve on DEX'te hangi swap'ın hangi havuza gelmek üzere olduğunu bildirir. Jito uyumlu bir gRPC akışı olarak çalışır.",
				},
				stack: ["Rust", "gRPC"],
				links: [
					{
						label: "Releases",
						href: "https://github.com/kaannakiin/deshred-dist",
					},
				],
				note: {
					en: "Binary release, free during the pilot",
					tr: "Binary sürüm, pilot süresince ücretsiz",
				},
			},
			{
				id: "turk-router",
				repo: "kaannakiin/turk-router",
				name: "turk-router",
				summary: {
					en: "One onchain instruction, find_route. Given candidate pools and your token accounts, it finds a profitable cycle against live pool state and executes it atomically, with no offchain quote.",
					tr: "Tek bir onchain instruction: find_route. Aday havuzları ve token hesaplarını verirsin; canlı havuz durumuna göre kârlı bir döngü bulup tek işlemde çalıştırır, offchain fiyat teklifine ihtiyaç duymaz.",
				},
				stack: ["Rust", "Solana"],
				links: [
					{
						label: "GitHub",
						href: "https://github.com/kaannakiin/turk-router",
					},
				],
			},
		],
	},
];

export const apps: App[] = [
	{
		name: "Sezzlee",
		summary: {
			en: "Chat with your files, databases and MCP servers.",
			tr: "Dosyalarınla, veritabanlarınla ve MCP sunucularınla sohbet et.",
		},
	},
	{
		name: "Oluno",
		summary: {
			en: "Find products from a photo.",
			tr: "Fotoğraftan ürün bul.",
		},
	},
	{
		name: "RecastX",
		summary: { en: "You, in every world.", tr: "Sen, her dünyada." },
	},
];

export const copy = {
	en: {
		activity: "Activity",
		lastUpdated: "Last updated",
		stars: "stars",
		work: "Work",
		apps: "Apps",
		appsIntro: "In App Store review. Links go live once they are approved.",
		inReview: "In review",
		viewHuman: "Human",
		viewAgent: "Agent",
		viewLabel: "Read this page as",
		themeLight: "Switch to light theme",
		themeDark: "Switch to dark theme",
		otherLocale: "Türkçe",
		source: "Source on GitHub",
		agentIntro:
			"The same page, as data. Agents can also fetch it as plain text from",
		notFound: "This page does not exist.",
		home: "Go to the home page",
	},
	tr: {
		activity: "Aktivite",
		lastUpdated: "Son güncelleme",
		stars: "yıldız",
		work: "İşler",
		apps: "Uygulamalar",
		appsIntro:
			"App Store incelemesinde. Onaylandıklarında bağlantıları eklenecek.",
		inReview: "İncelemede",
		viewHuman: "İnsan",
		viewAgent: "Ajan",
		viewLabel: "Bu sayfayı şöyle oku",
		themeLight: "Açık temaya geç",
		themeDark: "Koyu temaya geç",
		otherLocale: "English",
		source: "Kaynak kodu GitHub'da",
		agentIntro:
			"Aynı sayfa, veri olarak. Ajanlar düz metin halini şuradan da alabilir:",
		notFound: "Bu sayfa yok.",
		home: "Ana sayfaya dön",
	},
} satisfies Record<Locale, Record<string, string>>;

export function profileFor(locale: Locale, github?: GithubData) {
	const stats = github?.contributions && summarize(github.contributions.days);
	return {
		name: site.name,
		role: site.role[locale],
		about: site.bio[locale],
		contact: Object.fromEntries(site.contact.map((c) => [c.label, c.href])),
		...(github?.contributions &&
			stats && {
				github: {
					contributionsLastYear: github.contributions.total,
					activeDays: stats.activeDays,
					longestStreakDays: stats.longestStreak,
				},
			}),
		work: projectGroups.map((group) => ({
			group: group.title[locale],
			projects: group.projects.map((p) => {
				const repo = p.repo ? github?.repos[p.repo] : undefined;
				return {
					name: p.name,
					summary: p.summary[locale],
					stack: p.stack,
					...(p.note && { note: p.note[locale] }),
					...(repo && {
						stars: repo.stars,
						lastPush: repo.pushedAt.slice(0, 10),
					}),
					links: Object.fromEntries(p.links.map((l) => [l.label, l.href])),
					...(p.packages && { packages: p.packages }),
				};
			}),
		})),
		apps: apps.map((a) => ({
			name: a.name,
			status: "in_review",
			summary: a.summary[locale],
		})),
	};
}

export function llmsText(locale: Locale) {
	const p = profileFor(locale);
	const lines = [
		`# ${p.name}`,
		"",
		`> ${p.role}`,
		"",
		p.about,
		"",
		"## Contact",
		"",
		...Object.entries(p.contact).map(
			([label, href]) => `- [${label}](${href})`,
		),
	];
	for (const group of p.work) {
		lines.push("", `## ${group.group}`, "");
		for (const project of group.projects) {
			const primary = Object.values(project.links)[0];
			lines.push(`- [${project.name}](${primary}): ${project.summary}`);
		}
	}
	lines.push("", `## ${copy[locale].apps}`, "");
	for (const app of p.apps) {
		lines.push(`- ${app.name}: ${app.summary}`);
	}
	return `${lines.join("\n")}\n`;
}
