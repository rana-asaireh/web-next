'use client';

import React from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getPasswordVerificationSchema} from '@users/_lib/utils/account-settings/password-verification-schema';
import {IPasswordVerificationModalProps} from '@users/_lib/models/account-settings.interface';

const PasswordVerificationModal: React.FC<IPasswordVerificationModalProps> = ({
	opened,
	setOpened,
	title,
	body,
	hint,
	onSubmit,
	loading,
	type = 'info'
}) => {
	const t = useTranslations('user_settings');
	const tOthers = useTranslations('others');
	const passwordVerificationSchema = getPasswordVerificationSchema({t});
	const methods = useZodForm({
		inputSchema: passwordVerificationSchema,
		defaultValues: {
			password: ''
		} as FieldValues
	});
	const handleSubmit = async (data: FieldValues): Promise<void> => {
		try {
			await onSubmit(data.password);
			methods.reset();
			setOpened(false);
		} catch (_error) {
			// handled by hook
		}
	};
	const handleClose = (): void => {
		methods.reset();
		setOpened(false);
	};
	const handleFormSubmit = (): void => {
		methods.handleSubmit(handleSubmit, handleFormErrors)();
	};

	return (
		<KbModal
			modalSchema={{
				title: title,
				size: 'md',
				type: type,
				closeLabel: tOthers('no'),
				submitLabel: tOthers('yes')
			}}
			opened={opened}
			setOpened={setOpened}
			allowedUserTypes={[]}
			onCloseModal={handleClose}
			onSubmitClick={handleFormSubmit}
			isModalFooterDisabled={loading}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(handleSubmit, handleFormErrors)}>
					<Stack gap="sm">
						<Text size="md">{body}</Text>
						{hint && (
							<Text size="md" c="dimmed">
								{hint}
							</Text>
						)}
						<Box>
							{passwordVerificationSchema.map((inputSchema: InputSchema) => (
								<KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />
							))}
						</Box>
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default PasswordVerificationModal;
