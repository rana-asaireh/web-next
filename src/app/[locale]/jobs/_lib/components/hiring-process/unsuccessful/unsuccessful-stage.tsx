import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Card, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useInternalStages} from '../hooks/use-internal-stages';
import {KbPulse} from '@bloovo/web-core/ui';

const UnSuccessfulStage = (): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {applicant} = useInternalStages();
	const {fullName = ''} = applicant ?? {};

	return (
		<Stack h="100%" pt={{xs: '20vh'}} align="center" component={Card}>
			<KbPulse />
			<Text px="xs" ta="center" c={LAYOUT_COLORS.SUB_HEADING}>
				{t('has_been_move_unsuccessfully', {
					name: fullName
				})}
			</Text>
		</Stack>
	);
};

export default UnSuccessfulStage;
