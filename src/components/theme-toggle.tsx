import { Moon, Sun } from "lucide-react";
import { copy, type Locale } from "#/content/site";

export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})()`;

function toggleTheme() {
	const root = document.documentElement;
	const next = root.classList.contains("dark") ? "light" : "dark";
	root.classList.toggle("dark", next === "dark");
	localStorage.setItem("theme", next);
}

// The server cannot know the visitor's theme, so both icons and labels are
// rendered and CSS picks one; reading the theme in state would mismatch on hydration.
export function ThemeToggle({ locale }: { locale: Locale }) {
	const t = copy[locale];
	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="grid size-9 place-items-center rounded-md text-ink-soft transition-colors hover:bg-muted hover:text-ink"
		>
			<Sun className="hidden size-[18px] dark:block" aria-hidden />
			<Moon className="size-[18px] dark:hidden" aria-hidden />
			<span className="sr-only dark:hidden">{t.themeDark}</span>
			<span className="sr-only hidden dark:inline">{t.themeLight}</span>
		</button>
	);
}
