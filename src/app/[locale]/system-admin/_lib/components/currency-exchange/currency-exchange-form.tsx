'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {Stack, Box} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useTranslations} from 'next-intl';
import {getCurrencyExchangeFormSchema} from '@system-admin/_lib/utils/currency-exchange.schema';
import type {UseFormReturn} from 'react-hook-form';
import type {ICurrencyExchangeFormValues} from '@system-admin/_lib/models/currency-exchange.interface';

export const CurrencyExchangeForm = ({
	methods,
	isEdit,
	onSubmit
}: {
	methods: UseFormReturn<ICurrencyExchangeFormValues>;
	isEdit: boolean;
	onSubmit: (values: ICurrencyExchangeFormValues) => Promise<void> | void;
}): React.ReactElement => {
	const t = useTranslations('system-admin.currency_exchange');
	const {handleSubmit} = methods;
	const schema = getCurrencyExchangeFormSchema({t, isEdit});

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
				<Stack pb="md">
					{schema.map((inputSchema: InputSchema) => (
						<Box key={inputSchema.name}>
							<KbInputsRenderer inputSchema={inputSchema} />
						</Box>
					))}
				</Stack>
			</form>
		</FormProvider>
	);
};
