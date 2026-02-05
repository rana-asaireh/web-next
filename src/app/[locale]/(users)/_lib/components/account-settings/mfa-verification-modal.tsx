'use client';

import React from 'react';
import {Box, Stack, Text, Image, Flex} from '@mantine/core';
import {FieldValues, FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {TypeModal} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {getMfaVerificationSchema} from '@users/_lib/utils/account-settings/mfa-verification-schema';
import {IMfaVerificationModalProps} from '@users/_lib/models/account-settings.interface';

const MfaVerificationModal: React.FC<IMfaVerificationModalProps> = ({
	opened,
	setOpened,
	qrCode,
	onVerify,
	loading,
	isDisable = false
}) => {
	const tLogin = useTranslations('login');
	const tOthers = useTranslations('others');
	const tUserSettings = useTranslations('user_settings');
	const mfaVerificationSchema = getMfaVerificationSchema({t: tUserSettings});
	const methods = useZodForm({
		inputSchema: mfaVerificationSchema,
		defaultValues: {
			multi_factor_authentication_code: ''
		} as FieldValues
	});
	const handleSubmit = async (data: FieldValues): Promise<void> => {
		try {
			await onVerify({code: data.multi_factor_authentication_code});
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
				title: tLogin('mfa_header'),
				size: 'md',
				type: (isDisable ? 'danger' : 'info') as TypeModal,
				closeLabel: tOthers('cancel'),
				submitLabel: tOthers('save_changes')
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
					<Stack gap="md">
						{qrCode ? (
							<>
								<Text size="sm" c="dimmed">
									{tLogin('scan_qr_code_v1')}
								</Text>
								<Flex justify="center">
									<Image src={qrCode} alt={tLogin('qr_message')} w={200} h={200} />
								</Flex>
							</>
						) : (
							<Text size="sm" c="dimmed">
								{tLogin('enter_code_v1')}
							</Text>
						)}
						<Box>
							{mfaVerificationSchema.map((inputSchema: InputSchema) => (
								<KbInputsRenderer key={inputSchema.name} inputSchema={inputSchema} />
							))}
						</Box>
					</Stack>
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default MfaVerificationModal;
