import {ButtonGroup, Stack} from '@mantine/core';
import {Dispatch, SetStateAction} from 'react';
import {useTranslations} from 'next-intl';
import {InterviewType} from '@jobs/_lib/models/hiring-process/interview.type';
import {KbButton} from '@bloovo/web-core/ui';

const InterviewTypeBar = ({
	interviewType = 'fixed',
	disabled = false,
	setInterviewType
}: {
	interviewType?: string;
	disabled?: boolean;
	setInterviewType: Dispatch<SetStateAction<{type: InterviewType}>>;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const interviewTypes = [
		{label: t('fixed'), type: 'fixed'},
		{label: t('calendar'), type: 'calendar'}
	];

	return (
		<Stack>
			<ButtonGroup w={{lg: '30%'}} mt="xs">
				{interviewTypes.map(({label, type}) => (
					<KbButton
						key={type}
						schema={{
							label: label,
							variant:
								interviewType == type
									? 'filled'
									: 'linkOutlinePrimary',
							disabled
						}}
						onClick={() =>
							setInterviewType({type: type as InterviewType})
						}
					/>
				))}
			</ButtonGroup>
		</Stack>
	);
};

export default InterviewTypeBar;
