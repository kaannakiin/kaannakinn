import { useEffect, useRef } from "react";
import type { Locale } from "#/content/site";
import { summarize } from "#/lib/contributions";
import type { Contributions } from "#/lib/github";

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
const LABEL_H = 18;

const text = {
	en: {
		summary: (total: string, active: string, streak: string) =>
			`${total} contributions in the last year, on ${active} different days. Longest streak: ${streak} days.`,
		day: (count: number, date: string) =>
			`${count === 0 ? "No" : count} contribution${count === 1 ? "" : "s"} on ${date}`,
		less: "Less",
		more: "More",
		profile: "See it on GitHub",
	},
	tr: {
		summary: (total: string, active: string, streak: string) =>
			`Son bir yılda ${active} farklı günde ${total} katkı. En uzun seri: ${streak} gün.`,
		day: (count: number, date: string) =>
			`${date}: ${count === 0 ? "katkı yok" : `${count} katkı`}`,
		less: "Az",
		more: "Çok",
		profile: "GitHub'da gör",
	},
} satisfies Record<Locale, unknown>;

// Dates come as plain YYYY-MM-DD; parsing them as UTC and formatting in UTC
// keeps the server and the browser on the same calendar day.
const asUtc = (date: string) => new Date(`${date}T00:00:00Z`);

export function ContributionGraph({
	data,
	locale,
}: {
	data: Contributions;
	locale: Locale;
}) {
	const t = text[locale];
	const scroller = useRef<HTMLDivElement>(null);
	const nf = new Intl.NumberFormat(locale);
	const dayFormat = new Intl.DateTimeFormat(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
	const monthFormat = new Intl.DateTimeFormat(locale, {
		month: "short",
		timeZone: "UTC",
	});

	useEffect(() => {
		const el = scroller.current;
		if (el) el.scrollLeft = el.scrollWidth;
	}, []);

	const offset = asUtc(data.days[0].date).getUTCDay();
	const weeks = Math.ceil((data.days.length + offset) / 7);
	const width = weeks * STEP - GAP;
	const height = LABEL_H + 7 * STEP - GAP;

	const months: { x: number; label: string }[] = [];
	data.days.forEach((day, i) => {
		const d = asUtc(day.date);
		const col = Math.floor((i + offset) / 7);
		if (d.getUTCDate() <= 7 && d.getUTCDay() === 0 && col < weeks - 2) {
			months.push({ x: col * STEP, label: monthFormat.format(d) });
		}
	});

	const { activeDays, longestStreak } = summarize(data.days);

	return (
		<figure>
			<div ref={scroller} className="-mx-1 overflow-x-auto px-1 pb-2">
				<svg
					width={width}
					height={height}
					viewBox={`0 0 ${width} ${height}`}
					role="img"
					aria-label={t.summary(
						nf.format(data.total),
						nf.format(activeDays),
						nf.format(longestStreak),
					)}
					className="block"
				>
					{months.map((m) => (
						<text
							key={m.x}
							x={m.x}
							y={11}
							className="fill-ink-soft text-[11px]"
						>
							{m.label}
						</text>
					))}
					{data.days.map((day, i) => (
						<rect
							key={day.date}
							x={Math.floor((i + offset) / 7) * STEP}
							y={LABEL_H + ((i + offset) % 7) * STEP}
							width={CELL}
							height={CELL}
							rx={2}
							className={`heat-${day.level}`}
						>
							<title>
								{t.day(day.count, dayFormat.format(asUtc(day.date)))}
							</title>
						</rect>
					))}
				</svg>
			</div>
			<figcaption className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
				<p className="max-w-[52ch] leading-relaxed text-ink-soft">
					{t.summary(
						nf.format(data.total),
						nf.format(activeDays),
						nf.format(longestStreak),
					)}{" "}
					<a href="https://github.com/kaannakiin" className="ink-link">
						{t.profile}
					</a>
				</p>
				<div
					className="flex items-center gap-1.5 text-sm text-ink-soft"
					aria-hidden
				>
					{t.less}
					{[0, 1, 2, 3, 4].map((level) => (
						<svg key={level} width={CELL} height={CELL} aria-hidden="true">
							<rect
								width={CELL}
								height={CELL}
								rx={2}
								className={`heat-${level}`}
							/>
						</svg>
					))}
					{t.more}
				</div>
			</figcaption>
		</figure>
	);
}
