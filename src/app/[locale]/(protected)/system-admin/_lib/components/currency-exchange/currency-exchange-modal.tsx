'use client';

import React from 'react';
import {Box, Stack, Text, Title} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';
import {CurrencyExchangeForm} from '@locale/(protected)/system-admin/_lib/components/currency-exchange/currency-exchange-form';
import {useCurrencyExchangeForm} from '@locale/(protected)/system-admin/_lib/hooks/currency-exchange/use-currency-exchange-form';
import type {ICurrencyExchangeModalProps} from '@system-admin/_lib/models/currency-exchange.interface';
import {useCurrencyExchangeActions} from '@locale/(protected)/system-admin/_lib/hooks/currency-exchange/use-currency-exchange-actions';

export const CurrencyExchangeModal = ({
	opened,
	onClose,
	actionType,
	item
}: ICurrencyExchangeModalProps): React.ReactElement => {
	const t = useTranslations('currency_exchange');
	const {submitCurrencyExchange, isSubmitting, error, resetErrors} = useCurrencyExchangeActions();
	const isEdit = actionType === 'update';
	const {methods, onSubmit, handleCloseModal} = useCurrencyExchangeForm({
		opened,
		initialValue: item,
		actionType,
		submitCurrencyExchange,
		onClose,
		resetErrors
	});

	return (
		<KbModal
			modalSchema={{
				type: 'submit',
				closeIcon: true,
				closeLabel: t('close'),
				submitLabel: t('submit')
			}}
			opened={opened}
			onCloseModal={handleCloseModal}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
		>
			<Stack gap="lg">
				<Box pt="lg" pb="xs">
					<Title fw="bold" c="gray.9" fz="lg">
						{isEdit ? t('edit_currency') : t('add_currency')}
					</Title>
				</Box>
				<CurrencyExchangeForm methods={methods} onSubmit={onSubmit} isEdit={isEdit} />
				{error?.errors?.length && (
					<KbBlockquoteMessage>
						{error.errors.map(({error: fieldError}, index) => (
							<Text key={index} c={LAYOUT_COLORS.DANGER_COLOR}>
								{fieldError.message}
							</Text>
						))}
					</KbBlockquoteMessage>
				)}
			</Stack>
		</KbModal>
	);
};
