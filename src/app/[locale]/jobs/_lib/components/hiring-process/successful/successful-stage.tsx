import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Card, Stack, Text} from '@mantine/core';
import {IconCheckbox} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {useInternalStages} from '../hooks/use-internal-stages';

const SuccessfulStage = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {applicant} = useInternalStages();

	return (
		<Stack h="100%" pt={{xs: '20vh'}} align="center" component={Card}>
			<IconCheckbox
				stroke={1}
				size={65}
				radius={16}
				color="var(--mantine-color-success-5)"
			/>
			<Text px="xs" ta="center" c={LAYOUT_COLORS.SUB_HEADING}>
				{t('has_been_hired_successfully', {
					name: applicant?.fullName
				})}
			</Text>
		</Stack>
	);
};

export default SuccessfulStage;
