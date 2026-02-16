'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import PasswordVerificationModal from '@users/_lib/components/account-settings/password-verification-modal';
import {useWithdrawConsentSection} from '@users/_lib/hooks/account-settings/use-withdraw-consent-section';

export const WithdrawConsentSection = (): React.ReactNode => {
	const t = useTranslations('job_seeker');
	const {
		methods,
		withdrawConsentSchema,
		withdrawConsentModalOpened,
		handleInputChange,
		handleCloseModal,
		handleWithdrawConsentSubmit,
		isConsentWithdrawn
	} = useWithdrawConsentSection();

	return (
		<>
			<FormProvider {...methods}>
				<form>
					<Box>
						<Text fw={500} size="lg" my="xs">
							{t('withdraw_consent')}
						</Text>
						{withdrawConsentSchema.map((inputSchema: InputSchema) => (
							<KbInputsRenderer
								inputSchema={{
									...inputSchema,
									disabled:
										(methods.formState.isSubmitting && !withdrawConsentModalOpened) ||
										!!isConsentWithdrawn
								}}
								onInputChange={handleInputChange}
								key={inputSchema.name}
							/>
						))}
					</Box>
				</form>
			</FormProvider>
			<PasswordVerificationModal
				opened={withdrawConsentModalOpened}
				close={handleCloseModal}
				title={t('withdraw_consent')}
				body={t('are_you_sure_you_want_to_withdraw')}
				onSubmit={handleWithdrawConsentSubmit}
			/>
		</>
	);
};

export default WithdrawConsentSection;
