import React from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';

interface BroadcastModalProps {
	onSubmitClick: () => void;
}

const InfoBroadcastBody: React.FC<BroadcastModalProps> = ({onSubmitClick}) => {
	const t = useTranslations('jobs');

	const closeButtonProps: IKbButton = {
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
			<KbButton
				schema={closeButtonProps}
				onClick={onSubmitClick}
			></KbButton>
		</>
	);
};

export default InfoBroadcastBody;
