'use client';

import React from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getPasswordVerificationSchema} from '@users/_lib/utils/account-settings/password-verification-schema';
import {IPasswordVerificationModalProps} from '@users/_lib/models/account-settings.interface';

const PasswordVerificationModal: React.FC<IPasswordVerificationModalProps> = ({
	opened,
	close,
	title,
	body,
	hint,
	onSubmit
}) => {
	const t = useTranslations('user_settings');
	const tOthers = useTranslations('others');
	const {resetErrors} = useError();
	const passwordVerificationSchema = getPasswordVerificationSchema({t});
	const methods = useZodForm({
		inputSchema: passwordVerificationSchema
	});
	const handleSubmit = async (data: FieldValues): Promise<void> => {
		resetErrors();
		await onSubmit(data.password);
	};
	const handleClose = (): void => {
		methods.reset();
		resetErrors();
		close();
	};

	return (
		<KbModal
			modalSchema={{
				title: title,
				size: 'md',
				closeLabel: tOthers('no'),
				submitLabel: tOthers('yes')
			}}
			opened={opened}
			onCloseModal={handleClose}
			onSubmitClick={methods.handleSubmit(handleSubmit, handleFormErrors)}
			isModalFooterDisabled={methods.formState.isSubmitting}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(handleSubmit, handleFormErrors)}>
					<Stack gap="xs">
						<Text size="md">{body}</Text>
						{hint && (
							<Text size="md" c="dimmed">
								{hint}
							</Text>
						)}
						<Box>
							<KbInputsRenderer inputSchema={passwordVerificationSchema[0]} />
						</Box>
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default PasswordVerificationModal;
