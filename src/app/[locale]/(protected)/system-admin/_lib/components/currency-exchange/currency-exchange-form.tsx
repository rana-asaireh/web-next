'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Stack, Box} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useLocale, useTranslations} from 'next-intl';
import {getCurrencyExchangeFormSchema} from '@system-admin/_lib/utils/currency-exchange.schema';
import type {ICurrencyExchangeFormProps} from '@system-admin/_lib/models/currency-exchange.interface';

export const CurrencyExchangeForm = ({
	methods,
	onSubmit,
	isEdit = false
}: ICurrencyExchangeFormProps): React.ReactElement => {
	const t = useTranslations('currency_exchange');
	const locale = useLocale();
	const {handleSubmit} = methods;
	const currencyExchangeInputSchema = getCurrencyExchangeFormSchema({t, isEdit, locale});

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
				<Stack pb="md">
					{currencyExchangeInputSchema.map((inputSchema: InputSchema) => (
						<Box key={inputSchema.name}>
							<KbInputsRenderer inputSchema={inputSchema} />
						</Box>
					))}
				</Stack>
			</form>
		</FormProvider>
	);
};
