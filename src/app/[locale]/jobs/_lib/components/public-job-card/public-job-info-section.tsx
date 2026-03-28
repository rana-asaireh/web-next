import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {PublicJobInfoSectionProps} from '@jobs/_lib/models/public-job-search.interface';

const PublicJobInfoSection = ({
	title,
	company,
	location,
	orgStructureUnitsName,
	postedOn,
	closesOn,
	showFullDates = false,
	t
}: PublicJobInfoSectionProps): React.ReactNode => (
	<Stack gap={2}>
		<Text fw={700} fz={16} c={LAYOUT_COLORS.HEADING} tt="capitalize">
			{title}
		</Text>
		<Text c="primary" fw={500} tt="capitalize" fz={14}>
			{company}
		</Text>
		{orgStructureUnitsName && (
			<Text fz="14" c={LAYOUT_COLORS.SUB_HEADING}>
				{orgStructureUnitsName}
			</Text>
		)}
		<Text fz="14" opacity={0.5}>
			{location}
		</Text>

		{showFullDates && (
			<Stack gap={0}>
				{postedOn && (
					<Text fz="14" opacity={0.5}>
						{t('posted_on', {date: postedOn})}
					</Text>
				)}
				{closesOn && (
					<Text fz="14" opacity={0.5}>
						{t('closes_on', {date: closesOn})}
					</Text>
				)}
			</Stack>
		)}
	</Stack>
);

export default PublicJobInfoSection;
