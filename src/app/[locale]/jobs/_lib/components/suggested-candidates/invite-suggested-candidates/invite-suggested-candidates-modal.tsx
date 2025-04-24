'use client';

import React from 'react';
import {Stack, Box, Text} from '@mantine/core';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';

interface InviteSuggestedCandidateModalProps {
	opened: boolean;
	setOpened: (opened: boolean) => void;
	onSubmit: () => void;
	error?: {message: string} | null;
}

const InviteSuggestedCandidateModal: React.FC<
	InviteSuggestedCandidateModalProps
> = ({opened, setOpened, onSubmit, error}) => {
	const t = useTranslations('jobs');

	return (
		<JbModal
			modalSchema={{
				size: 'sm',
				growSubmitButtons: true
			}}
			opened={opened}
			onSubmitClick={() => onSubmit()}
			setOpened={setOpened}
		>
			<Stack>
				<Stack mt="lg">
					<Text fz="lg" mb="md" fw="bold">
						{t('are_you_sure_you_want_to_invite_this_candidate')}
					</Text>
				</Stack>
				{error && (
					<Box mt="0">
						<JbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error.message}
							</Text>
						</JbBlockquoteMessage>
					</Box>
				)}
			</Stack>
		</JbModal>
	);
};

export default InviteSuggestedCandidateModal;
