// Months are 0-indexed everywhere (January is 0), as in the Date API

export function getMonthDays(year: number, month: number): number[] {
	// Day 0 of the next month is the last day of this month
	const length = new Date(year, month + 1, 0).getDate();
	return Array.from({ length }, (_, i) => i + 1);
}

export function isToday(year: number, month: number, day: number): boolean {
	return new Date(year, month, day).toDateString() === new Date().toDateString();
}
