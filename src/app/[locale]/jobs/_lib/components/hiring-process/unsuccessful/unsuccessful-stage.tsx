import JbPulse from '@/core/ui/components/jb-pulse/jb-pulse';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Card, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useInternalStages} from '../hooks/use-internal-stages';

const UnSuccessfulStage = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {applicant} = useInternalStages();

	return (
		<Stack h="100%" pt={{xs: '20vh'}} align="center" component={Card}>
			<JbPulse />
			<Text px="xs" ta="center" c={LAYOUT_COLORS.SUB_HEADING}>
				{t('has_been_move_unsuccessfully', {
					name: applicant?.fullName
				})}
			</Text>
		</Stack>
	);
};

export default UnSuccessfulStage;
