import React from 'react';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';

interface BroadcastModalProps {
	onSubmitClick: () => void;
}

const InfoBroadcastBody: React.FC<BroadcastModalProps> = ({onSubmitClick}) => {
	const t = useTranslations('jobs');

	const closeButtonProps: IJbButton = {
		label: t('view_broadcast_history'),
		variant: 'filled',
		fullWidth: false
	};

	return (
		<>
			<Stack align="center" justify="center" gap={0}>
				<Text fw="bold" size="lg">
					{t('successfully_broadcast')}
				</Text>
				<Text fw="bold" size="lg">
					{t('your_job_with_number_candidates', {number: 5})}
				</Text>
			</Stack>
			<JbButton
				schema={closeButtonProps}
				onClick={onSubmitClick}
			></JbButton>
		</>
	);
};

export default InfoBroadcastBody;
