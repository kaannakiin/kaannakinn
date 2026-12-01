import { copy, type Locale, profileFor } from "#/content/site";
import type { GithubData } from "#/lib/github";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const isUrl = (value: string) => /^(https?:|mailto:)/.test(value);

function JsonValue({ value, depth }: { value: Json; depth: number }) {
	const pad = "  ".repeat(depth + 1);
	const closePad = "  ".repeat(depth);
	const punct = (s: string) => (
		<span className="text-(--syntax-punct)">{s}</span>
	);

	if (typeof value === "string") {
		const text = JSON.stringify(value);
		return isUrl(value) ? (
			<a
				href={value}
				className="text-(--syntax-string) underline decoration-(--syntax-punct)/50 underline-offset-2 hover:decoration-current"
			>
				{text}
			</a>
		) : (
			<span className="text-(--syntax-string)">{text}</span>
		);
	}
	if (value === null || typeof value !== "object") {
		return <span className="text-accent">{String(value)}</span>;
	}
	if (Array.isArray(value)) {
		if (value.every((v) => typeof v === "string") && value.length <= 4) {
			return (
				<>
					{punct("[")}
					{value.map((v, i) => (
						<span key={String(v)}>
							<JsonValue value={v} depth={depth + 1} />
							{i < value.length - 1 && punct(", ")}
						</span>
					))}
					{punct("]")}
				</>
			);
		}
		return (
			<>
				{punct("[")}
				{"\n"}
				{value.map((v, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static, never reordered
					<span key={i}>
						{pad}
						<JsonValue value={v} depth={depth + 1} />
						{i < value.length - 1 && punct(",")}
						{"\n"}
					</span>
				))}
				{closePad}
				{punct("]")}
			</>
		);
	}
	const entries = Object.entries(value);
	return (
		<>
			{punct("{")}
			{"\n"}
			{entries.map(([key, v], i) => (
				<span key={key}>
					{pad}
					<span className="text-(--syntax-key)">{JSON.stringify(key)}</span>
					{punct(": ")}
					<JsonValue value={v} depth={depth + 1} />
					{i < entries.length - 1 && punct(",")}
					{"\n"}
				</span>
			))}
			{closePad}
			{punct("}")}
		</>
	);
}

export function AgentView({
	locale,
	github,
}: {
	locale: Locale;
	github: GithubData;
}) {
	const t = copy[locale];
	return (
		<section className="pt-10 pb-24">
			<h1 className="sr-only">Kaan Akın</h1>
			<p className="text-ink-soft">
				{t.agentIntro}{" "}
				<a href="/llms.txt" className="ink-link font-mono text-[0.95em]">
					/llms.txt
				</a>
			</p>
			<pre className="mt-6 overflow-x-auto rounded-lg border border-rule bg-card p-5 font-mono text-[0.8rem] leading-relaxed sm:text-sm">
				<code>
					<JsonValue value={profileFor(locale, github) as Json} depth={0} />
				</code>
			</pre>
		</section>
	);
}
