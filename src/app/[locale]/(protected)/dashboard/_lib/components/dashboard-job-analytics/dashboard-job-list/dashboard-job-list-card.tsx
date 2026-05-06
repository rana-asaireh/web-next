import {Box, Card, Group, Stack, Text} from '@mantine/core';
import {IJobPostHit} from '@dashboard/_lib/models/dashboard-job-post-search.interface';
import {useLocale, useTranslations} from 'next-intl';
import {CardColor} from '@dashboard/_lib/models/dashboard.type';
import {getDashboardJobListCardView} from '@dashboard/_lib/utils/dashboard-job-list-card';

const DashboardJobListCard = ({job, color}: {job: IJobPostHit; color: CardColor}): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const {title, jobLocation, createdOn, expiryDay, expiryMonthYear, cardBg, accent, badgeBg, badgeDayText} =
		getDashboardJobListCardView({job, color, locale, t});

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
