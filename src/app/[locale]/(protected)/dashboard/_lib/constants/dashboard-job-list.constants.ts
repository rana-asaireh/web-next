import {CardColor} from '@dashboard/_lib/models/dashboard-job-post-search.type';

export const JOB_LIST_CARD_THEME: Record<
	CardColor,
	{cardBg: string; accent: string; badgeBg: string; badgeDayText: string}
> = {
	blue: {
		cardBg: 'var(--mantine-color-primary-1)',
		accent: 'var(--mantine-color-misc-5)',
		badgeBg: 'var(--mantine-color-primary-0)',
		badgeDayText: 'var(--mantine-color-dark-8)'
	},
	yellow: {
		cardBg: 'var(--mantine-color-warning-9)',
		accent: 'var(--mantine-color-misc-5)',
		badgeBg: 'var(--mantine-color-warning-1)',
		badgeDayText: 'var(--mantine-color-dark-8)'
	},
	red: {
		cardBg: 'var(--mantine-color-red-0)',
		accent: 'var(--mantine-color-misc-5)',
		badgeBg: 'var(--mantine-color-red-2)',
		badgeDayText: 'var(--mantine-color-red-8)'
	}
};
