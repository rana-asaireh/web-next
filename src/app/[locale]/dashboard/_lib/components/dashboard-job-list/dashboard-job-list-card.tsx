'use client';

import {Box, Card, Group, Stack, Text} from '@mantine/core';
import {DashboardJobListCardProps} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {JOB_LIST_CARD_THEME} from '@dashboard/_lib/constants/dashboard-job-list.constants';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

const DashboardJobListCard = ({job, color}: DashboardJobListCardProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const source = job._source;
	const lang = locale.toUpperCase() as LanguagesAbbreviations;

	const title = source.translations?.[lang]?.title || source.basic_details?.title || '';
	const cityName = source.extra_details?.job_city?.[0]?.translations?.[lang]?.job_post ?? '';
	const countryName = source.extra_details?.job_country?.translations?.[lang]?.job_post ?? '';
	const jobLocation = [cityName, countryName].filter(Boolean).join(', ');
	const createdOn = formatDate({dateString: source.created_at, locale: lang});

	const expiryDateRaw = source.extra_details?.expiry_date;
	const expiryDateObj = expiryDateRaw ? new Date(expiryDateRaw) : null;
	const expiryDay = expiryDateObj ? expiryDateObj.toLocaleDateString(locale, {day: 'numeric'}) : '';
	const expiryMonthYear = expiryDateObj
		? expiryDateObj.toLocaleDateString(locale, {month: 'short', year: 'numeric'})
		: '';

	const {accent, badgeBg, badgeText} = JOB_LIST_CARD_THEME[color];

	return (
		<Card withBorder radius="md" p="md" mb={4}>
			<Group justify="space-between" align="flex-start" wrap="nowrap" gap="md">
				<Stack gap={6} style={{flex: 1, minWidth: 0}}>
					<Text fw="bold" size="sm" c="dark.8" lineClamp={2}>
						{title}
					</Text>
					<Text size="xs" c={accent} truncate="end">
						{jobLocation || '—'}
					</Text>
					<Text size="xs" c={accent}>
						{t('created_on')} {createdOn}
					</Text>
				</Stack>

				<Box
					px="sm"
					py={8}
					style={{
						background: badgeBg,
						borderRadius: 'var(--mantine-radius-md)',
						textAlign: 'center',
						minWidth: 80,
						flexShrink: 0
					}}
				>
					<Text size="xs" c={badgeText} fw={500} lh={1.5}>
						{t('expires_on')}
					</Text>
					<Text fw="bold" size="xl" c={badgeText} lh={1}>
						{expiryDay}
					</Text>
					<Text size="xs" c={badgeText} lh={1.5}>
						{expiryMonthYear}
					</Text>
				</Box>
			</Group>
		</Card>
	);
};

export default DashboardJobListCard;
