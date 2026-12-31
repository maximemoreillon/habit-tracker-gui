import type { Timestamp } from 'firebase/firestore';

export const DEFAULT_COLOR = '#c00000';

export interface Habit {
	id: string;
	title: string;
	description: string;
	category?: string;
	/** Hexadecimal color */
	color?: string;
}

export interface Achievement {
	id: string;
	time: Timestamp;
}
