'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import useResendPassword from '@jobs/_lib/components/card-actions/hooks/use-resend-password';
import {Stack, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton, KbModal, KbError} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

const ResendPassword: React.FC<{jobseekerId?: string; jobPostId?: string}> = ({
	jobseekerId = '',
	jobPostId = ''
}) => {
	const t = useTranslations('jobs');
	const {
		resendActivationCardActionButtonProps,
		isResendPasswordModalOpened,
		loadingResendPasswordModal,
		error,
		setResendPasswordModal,
		handleResendPasswordModal
	} = useResendPassword({t});

	const handleModalSubmit = async (): Promise<void> => {
		await handleResendPasswordModal({jobPostId, jobseekerId, t});
	};

	return (
		<>
			<KbProtectedButton allowedUserTypes={[USER_TYPE.EMPLOYER]}>
				<KbCardActionButton
					{...resendActivationCardActionButtonProps}
				/>
			</KbProtectedButton>
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true
				}}
				isModalFooterDisabled={loadingResendPasswordModal}
				opened={isResendPasswordModalOpened}
				setOpened={setResendPasswordModal}
				onSubmitClick={handleModalSubmit}
				allowedUserTypes={[USER_TYPE.EMPLOYER]}
			>
				<Stack mt="lg" gap={0}>
					<Text fw="bold">
						{t('resend_activation_message_jobseeker')}
					</Text>
					{error?.message && (
						<KbError>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbError>
					)}
				</Stack>
			</KbModal>
		</>
	);
};

export default ResendPassword;
