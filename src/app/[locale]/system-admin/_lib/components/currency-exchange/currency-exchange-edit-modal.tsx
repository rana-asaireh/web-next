'use client';

import React from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {CurrencyExchangeForm} from '@system-admin/_lib/components/currency-exchange/currency-exchange-form';
import {useCurrencyExchangeForm} from '@system-admin/_lib/hooks/currency-exchange/use-currency-exchange-form';
import {ICurrencyExchangeEditModalProps} from '@system-admin/_lib/models/currency-exchange.interface';
import {useCurrencyExchangeActions} from '@system-admin/_lib/hooks/currency-exchange/use-currency-exchange-actions';

export const CurrencyExchangeEditModal = ({
	opened,
	onClose,
	item
}: ICurrencyExchangeEditModalProps): React.ReactElement => {
	const t = useTranslations('currency_exchange');
	const {submitCurrencyExchange, isSubmitting} = useCurrencyExchangeActions();
	const {methods, onSubmit} = useCurrencyExchangeForm({
		opened,
		initialValue: item,
		actionType: 'update',
		submitCurrencyExchange,
		onClose
	});

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				closeLabel: t('close'),
				submitLabel: t('submit')
			}}
			opened={opened}
			onCloseModal={onClose}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
		>
			<Stack gap="lg">
				<Box pt="lg" pb="xs">
					<Title fw="bold" c="gray.9" fz="lg">
						{t('edit_currency')}
					</Title>
				</Box>
				<CurrencyExchangeForm methods={methods} onSubmit={onSubmit} isEdit />
			</Stack>
		</KbModal>
	);
};
