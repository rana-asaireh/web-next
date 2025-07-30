import {useLocale, useTranslations} from 'next-intl';
import {Flex, Text} from '@mantine/core';
import {formatDate, getFormattedDateDifference} from '@bloovo/web-core/utils';

const JobseekerDateFormater = ({
	endDate,
	startDate,
	isPresent = false
}: {
	startDate: string;
	endDate: string;
	isPresent?: boolean;
}): React.ReactNode => {
	const t = useTranslations('job_seeker');
	const locale = useLocale();
	const isPresentStatus = isPresent || !endDate;

	if (!startDate && !endDate) return <Text size="sm"> - </Text>;

	return (
		<>
			{startDate && (
				<Flex>
					<Text size="sm">
						{formatDate({
							dateString: startDate,
							withDay: false,
							locale
						})}
					</Text>
					{(endDate || isPresentStatus) && (
						<Text size="sm" px="xs">
							{t('dash')}
						</Text>
					)}
					{endDate && (
						<Text size="sm">
							{formatDate({
								dateString: endDate,
								withDay: false,
								locale
							})}
						</Text>
					)}
					{isPresentStatus && <Text size="sm">{t('present')}</Text>}
					<Text size="sm" px="xs">
						{getFormattedDateDifference({
							startDate: startDate,
							endDate: endDate || new Date().toISOString(),
							t
						})}
					</Text>
				</Flex>
			)}
		</>
	);
};

export default JobseekerDateFormater;
