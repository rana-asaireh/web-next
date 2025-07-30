'use client';

import React from 'react';
import {Stack, Box, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbModal, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';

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
		<KbModal
			modalSchema={{
				size: 'sm',
				growSubmitButtons: true
			}}
			opened={opened}
			onSubmitClick={() => onSubmit()}
			setOpened={setOpened}
			allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
		>
			<Stack>
				<Stack mt="lg">
					<Text fz="lg" mb="md" fw="bold">
						{t('are_you_sure_you_want_to_invite_this_candidate')}
					</Text>
				</Stack>
				{error && (
					<Box mt="0">
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error.message}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
			</Stack>
		</KbModal>
	);
};

export default InviteSuggestedCandidateModal;
