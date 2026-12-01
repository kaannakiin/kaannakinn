export type ContributionDay = { date: string; count: number; level: number };

export function summarize(days: ContributionDay[]) {
	let activeDays = 0;
	let longestStreak = 0;
	let streak = 0;
	let bestDay = days[0];
	for (const day of days) {
		if (day.count > 0) {
			activeDays++;
			streak++;
			longestStreak = Math.max(longestStreak, streak);
		} else {
			streak = 0;
		}
		if (day.count > (bestDay?.count ?? 0)) bestDay = day;
	}
	return { activeDays, longestStreak, bestDay };
}
