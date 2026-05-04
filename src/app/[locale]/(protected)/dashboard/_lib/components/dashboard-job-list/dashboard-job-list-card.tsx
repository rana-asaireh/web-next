import {Box, Card, Group, Stack, Text} from '@mantine/core';
import {IJobPostHit} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {JOB_LIST_CARD_THEME} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {CardColor} from '@dashboard/_lib/models/dashboard.type';

const DashboardJobListCard = ({job, color}: {job: IJobPostHit; color: CardColor}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const lang = locale.toUpperCase() as LanguagesAbbreviations;
	const {basic_details, extra_details, created_at} = job._source;
	const {job_city, job_country, expiry_date} = extra_details ?? {};
	const [firstCity] = job_city ?? [];
	const {translations} = job._source;
	const title = translations?.[lang]?.title || basic_details?.title || '';
	const cityName = getFieldTranslation({field: firstCity, translationKey: 'job_post', locale}) || '';
	const countryName = getFieldTranslation({field: job_country, translationKey: 'job_post', locale}) || '';
	const jobLocation = [cityName, countryName].filter(Boolean).join(t('comma'));
	const createdOn = formatDate({dateString: created_at, locale: lang});
	const expiryDateObj = expiry_date ? new Date(expiry_date) : null;
	const expiryDay = expiryDateObj ? expiryDateObj.toLocaleDateString(locale, {day: 'numeric'}) : '';
	const expiryMonthYear = expiryDateObj
		? `${expiryDateObj.toLocaleDateString(locale, {month: 'short'})}, ${expiryDateObj.toLocaleDateString(locale, {year: 'numeric'})}`
		: '';
	const {cardBg, accent, badgeBg, badgeDayText} = JOB_LIST_CARD_THEME[color];

	return (
		<Card radius="md" p="md" mb={4} style={{background: cardBg}}>
			<Group justify="space-between" align="flex-start" wrap="nowrap" gap="md">
				<Stack gap={6} style={{flex: 1, minWidth: 0}}>
					<Text fw="500" c="dark.8">
						{title}
					</Text>
					<Text c={accent}>{jobLocation || '—'}</Text>
					<Text c={accent}>
						{t('created_on')} {createdOn}
					</Text>
				</Stack>

				<Box p="sm" bg={badgeBg} bdrs="lg" miw={110} ta="start">
					<Text size="xs" c="misc.5" fw="500">
						{t('expires_on')}
					</Text>
					<Text fw="500" fz="24px" c={badgeDayText}>
						{expiryDay}
					</Text>
					<Text size="sm" c="dark.9">
						{expiryMonthYear}
					</Text>
				</Box>
			</Group>
		</Card>
	);
};

export default DashboardJobListCard;
