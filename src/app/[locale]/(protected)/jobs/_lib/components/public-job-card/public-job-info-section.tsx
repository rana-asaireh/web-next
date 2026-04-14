import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {PublicJobInfoSectionProps} from '@jobs/_lib/models/public-job-search.interface';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {useLocale} from 'next-intl';
import {formatDate} from '@bloovo/web-core/utils';

const PublicJobInfoSection = ({
	title,
	company,
	location,
	postedOn,
	closesOn,
	showFullDates = false,
	t
}: PublicJobInfoSectionProps): React.ReactNode => {
	const locale = useLocale();
	const postedOnDate = formatDate({dateString: postedOn ?? '', locale});
	const closesOnDate = formatDate({dateString: closesOn ?? '', locale});

	return (
		<Stack gap={2}>
			<KbTruncatedText tooltipText={title} textSchema={{fw: 500, tt: 'capitalize', maw: '90%'}}>
				{title}
			</KbTruncatedText>
			<KbTruncatedText
				tooltipText={company}
				textSchema={{c: 'primary', fz: 14, fw: 500, tt: 'capitalize', maw: '90%'}}
			>
				{company}
			</KbTruncatedText>
			<Text fz="14" c={LAYOUT_COLORS.HEADING}>
				{location}
			</Text>

			{showFullDates && (
				<Stack gap={0}>
					{postedOn && (
						<Text fz="14" c={LAYOUT_COLORS.HEADING}>
							{t('posted_on', {date: postedOnDate})}
						</Text>
					)}
					{closesOn && (
						<Text fz="14" c={LAYOUT_COLORS.HEADING}>
							{t('closes_on', {date: closesOnDate})}
						</Text>
					)}
				</Stack>
			)}
		</Stack>
	);
};

export default PublicJobInfoSection;
