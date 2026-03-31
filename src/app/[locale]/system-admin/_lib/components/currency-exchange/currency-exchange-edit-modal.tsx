'use client';

import React from 'react';
import {Box, Divider, Stack, Title} from '@mantine/core';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {CurrencyExchangeForm} from './currency-exchange-form';
import {useCurrencyExchangeForm} from '@system-admin/_lib/hooks/currency-exchange/use-currency-exchange-form';
import type {
	ICurrencyExchangeFormValues,
	ICurrencyExchangeSettings
} from '@system-admin/_lib/models/currency-exchange.interface';

export const CurrencyExchangeEditModal = ({
	opened,
	onClose,
	item,
	onSubmit,
	isSubmitting
}: {
	opened: boolean;
	onClose: () => void;
	item?: ICurrencyExchangeSettings;
	onSubmit: (values: ICurrencyExchangeFormValues) => Promise<void>;
	isSubmitting: boolean;
}): React.ReactElement => {
	const t = useTranslations('system-admin.currency_exchange');
	const tOthers = useTranslations('others');
	const {methods} = useCurrencyExchangeForm({opened, initialValue: item});

	return (
		<KbModal
			modalSchema={{
				closeIcon: true,
				closeLabel: tOthers('close'),
				submitLabel: tOthers('submit')
			}}
			opened={opened}
			onCloseModal={onClose}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isSubmitting}
		>
			<Stack gap="lg">
				<Box pt="lg" pb="xs">
					<Title fw="bold" c="gray.9" fz="lg">
						{t('edit_title')}
					</Title>
				</Box>
				<Box mx="-lg">
					<Divider />
				</Box>
				<CurrencyExchangeForm methods={methods} isEdit={true} onSubmit={onSubmit} />
			</Stack>
		</KbModal>
	);
};
