'use client';

import React from 'react';
import {Text, Flex} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {InputSchema, KbInputsRenderer, KbImage} from '@bloovo/web-core/ui';
import {TypeModal} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getMfaVerificationSchema} from '@users/_lib/utils/account-settings/mfa-verification-schema';
import {IMfaVerificationModalProps} from '@users/_lib/models/account-settings.interface';

const MfaVerificationModal: React.FC<IMfaVerificationModalProps> = ({
	opened,
	close,
	qrCode,
	onVerify,
	loading,
	isDisable = false
}) => {
	const tLogin = useTranslations('login');
	const tOthers = useTranslations('others');
	const tUserSettings = useTranslations('user_settings');
	const {setErrors, resetErrors} = useError();
	const mfaVerificationSchema = getMfaVerificationSchema({t: tLogin});
	const methods = useZodForm({
		inputSchema: mfaVerificationSchema,
		defaultValues: {
			multi_factor_authentication_code: ''
		} as FieldValues
	});

	const handleSubmit = async (data: FieldValues): Promise<void> => {
		resetErrors();
		try {
			await onVerify({code: data.multi_factor_authentication_code});
			handleClose();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const handleClose = (): void => {
		methods.reset();
		resetErrors();
		close();
	};

	return (
		<KbModal
			modalSchema={{
				title: tLogin('mfa_header'),
				size: 'md',
				type: (isDisable ? 'danger' : 'submit') as TypeModal,
				closeLabel: tUserSettings('close'),
				submitLabel: tOthers('save_changes')
			}}
			opened={opened}
			setOpened={close}
			onCloseModal={handleClose}
			onSubmitClick={methods.handleSubmit(handleSubmit)}
			isModalFooterDisabled={loading}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(handleSubmit)}>
					{qrCode ? (
						<>
							<Text size="sm" c="dimmed">
								{tLogin('scan_qr_code')}
							</Text>
							<Flex justify="center">
								<KbImage
									schema={{
										src: qrCode,
										alt: tLogin('qr_message'),
										width: 200,
										height: 200
									}}
								/>
							</Flex>
						</>
					) : (
						<Text size="sm" c="dimmed" pb="md">
							{tLogin('enter_code')}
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
