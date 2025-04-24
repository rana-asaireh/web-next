import {ButtonGroup, Stack, Title} from '@mantine/core';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {Dispatch, SetStateAction} from 'react';
import {useViewportSize} from '@mantine/hooks';
import {getInterviewDurations} from '@jobs/_lib/utils/hiring-process/interview';

const InterviewDurationBar = ({
	interviewDuration = 30,
	disabled = false,
	setInterviewDuration
}: {
	interviewDuration?: number;
	disabled?: boolean;
	setInterviewDuration: Dispatch<SetStateAction<{duration: number}>>;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const durations = getInterviewDurations({t});
	const {width} = useViewportSize();

	return (
		<Stack>
			<Title fz="md">{t('interview_duration')}</Title>
			<ButtonGroup
				mt="xs"
				w={{lg: '70%'}}
				orientation={width > 1320 ? 'horizontal' : 'vertical'}
			>
				{durations.map(({duration, label}) => (
					<JbButton
						key={duration}
						schema={{
							label,
							variant:
								interviewDuration == duration
									? 'filled'
									: 'linkOutlinePrimary',
							disabled
						}}
						onClick={() =>
							setInterviewDuration({duration: duration || 0})
						}
					/>
				))}
			</ButtonGroup>
		</Stack>
	);
};

export default InterviewDurationBar;
