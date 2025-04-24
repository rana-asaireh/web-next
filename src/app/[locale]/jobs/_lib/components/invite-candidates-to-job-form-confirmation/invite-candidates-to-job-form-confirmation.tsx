'use client';

import React from 'react';
import {Stack, Box, Text} from '@mantine/core';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

interface IInviteCandidatesToJobFormConfirmation {
	opened: boolean;
	setOpened: (opened: boolean) => void;
	onSubmit: () => void;
	error?: {message: string} | null;
	message: string;
}

const InviteCandidatesToJobFormConfirmation: React.FC<
	IInviteCandidatesToJobFormConfirmation
> = ({opened, setOpened, onSubmit, error, message}) => {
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
						{message}
					</Text>
				</Stack>
				{error?.message && (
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

export default InviteCandidatesToJobFormConfirmation;
