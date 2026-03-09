'use client';

import React from 'react';
import {Text, Flex} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {InputSchema, KbInputsRenderer, KbImage} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getMfaVerificationSchema} from '@users/_lib/utils/user-settings/mfa-verification-schema';
import {IMfaVerificationModalProps, IMfaVerificationFormValues} from '@users/_lib/models/user-settings.interface';
import {handleFormErrors} from '@bloovo/web-core/error';

const MfaVerificationModal: React.FC<IMfaVerificationModalProps> = ({opened, close, qrCode, onVerify}) => {
	const t = useTranslations('user_settings');
	const mfaVerificationSchema = getMfaVerificationSchema({t});
	const methods = useZodForm<IMfaVerificationFormValues>({
		inputSchema: mfaVerificationSchema
	});

	const handleSubmit = async (data: IMfaVerificationFormValues): Promise<void> => {
		const success = await onVerify({code: data.code});
		if (success) {
			handleClose();
		}
	};

	const handleClose = (): void => {
		methods.reset();
		close();
	};

	return (
		<KbModal
			modalSchema={{
				title: t('mfa_header'),
				size: 'md',
				closeLabel: t('close'),
				submitLabel: t('save_changes')
			}}
			opened={opened}
			onCloseModal={handleClose}
			onSubmitClick={methods.handleSubmit(handleSubmit, handleFormErrors)}
			isModalFooterDisabled={methods.formState.isSubmitting}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(handleSubmit, handleFormErrors)}>
					{qrCode ? (
						<>
							<Text size="sm" c="dimmed">
								{t('scan_qr_code')}
							</Text>
							<Flex justify="center">
								<KbImage
									schema={{
										src: qrCode,
										alt: t('qr_message'),
										width: 200,
										height: 200
									}}
								/>
							</Flex>
						</>
					) : (
						<Text size="sm" c="dimmed" pb="md">
							{t('enter_code')}
						</Text>
					)}
					{mfaVerificationSchema.map((inputSchema: InputSchema) => (
						<KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />
					))}
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default MfaVerificationModal;
