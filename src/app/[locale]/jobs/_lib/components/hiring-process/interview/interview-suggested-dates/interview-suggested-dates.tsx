import {TIME_PERIOD} from '@bloovo/web-core/constants';
import {formatDate} from '@bloovo/web-core/utils';
import {Card, Group, Stack, Text, Title} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';

const InterviewSuggestedDates = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const locale = useLocale();
	const suggestedDates = ['03-14-2025', '12-12-2024', '10-23-2024'];

	return (
		<Stack>
			<Title order={6}>{t('suggested_dates')}/Asia(Jerusalem)</Title>
			<Group>
				{suggestedDates.map((date) => {
					return (
						<Card
							key={date}
							radius="xs"
							bg="success.0"
							p="sm"
							withBorder
						>
							<Text size="sm" c="success.7">
								{formatDate({dateString: date, locale})} - 02:33
								{TIME_PERIOD.PM}
							</Text>
						</Card>
					);
				})}
			</Group>
		</Stack>
	);
};

export default InterviewSuggestedDates;
