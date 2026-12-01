import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "#/components/theme-toggle";
import { copy, type Locale } from "#/content/site";
import { cn } from "#/lib/utils";

export type View = "human" | "agent";

const localeParam = (locale: Locale) => (locale === "en" ? undefined : locale);

export function SiteHeader({ locale, view }: { locale: Locale; view: View }) {
	const t = copy[locale];
	const otherLocale: Locale = locale === "en" ? "tr" : "en";

	return (
		<header className="flex items-center justify-between gap-4 py-6">
			<Link
				to="/{-$lang}"
				params={{ lang: localeParam(locale) }}
				className="font-semibold tracking-tight text-ink no-underline"
			>
				kaanakin.dev
			</Link>

			<div className="flex items-center gap-1 sm:gap-2">
				<fieldset className="flex rounded-lg border border-rule p-0.5 text-sm">
					<legend className="sr-only">{t.viewLabel}</legend>
					{(["human", "agent"] as const).map((option) => (
						<Link
							key={option}
							to="/{-$lang}"
							params={{ lang: localeParam(locale) }}
							search={option === "agent" ? { view: "agent" } : {}}
							viewTransition
							aria-current={view === option ? "true" : undefined}
							className={cn(
								"rounded-md px-2.5 py-1 no-underline transition-colors",
								view === option
									? "bg-ink text-paper"
									: "text-ink-soft hover:text-ink",
							)}
						>
							{option === "human" ? t.viewHuman : t.viewAgent}
						</Link>
					))}
				</fieldset>

				<Link
					to="/{-$lang}"
					params={{ lang: localeParam(otherLocale) }}
					search={(prev) => prev}
					hrefLang={otherLocale}
					className="rounded-md px-2 py-1.5 text-sm text-ink-soft no-underline transition-colors hover:bg-muted hover:text-ink"
				>
					{t.otherLocale}
				</Link>

				<ThemeToggle locale={locale} />
			</div>
		</header>
	);
}
