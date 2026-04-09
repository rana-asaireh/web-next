import {CardColor} from '@dashboard/_lib/models/dashboard-job-post-search.type';

export const JOB_LIST_CARD_THEME: Record<CardColor, {accent: string; badgeBg: string; badgeText: string}> = {
	blue: {
		accent: 'var(--mantine-color-primary-6)',
		badgeBg: 'var(--mantine-color-primary-0)',
		badgeText: 'var(--mantine-color-primary-8)'
	},
	yellow: {
		accent: 'var(--mantine-color-yellow-6)',
		badgeBg: 'var(--mantine-color-yellow-1)',
		badgeText: 'var(--mantine-color-yellow-9)'
	},
	red: {
		accent: 'var(--mantine-color-red-6)',
		badgeBg: 'var(--mantine-color-red-1)',
		badgeText: 'var(--mantine-color-red-8)'
	}
};
