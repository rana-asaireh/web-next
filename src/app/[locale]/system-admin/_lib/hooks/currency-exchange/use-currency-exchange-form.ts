'use client';

import {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useTranslations} from 'next-intl';
import type {
	ICurrencyExchangeFormValues,
	ICurrencyExchangeSettings
} from '@system-admin/_lib/models/currency-exchange.interface';
import {getCurrencyExchangeFormSchema} from '@system-admin/_lib/utils/currency-exchange.schema';

export const useCurrencyExchangeForm = ({
	opened,
	initialValue
}: {
	opened: boolean;
	initialValue?: ICurrencyExchangeSettings;
}): {
	methods: ReturnType<typeof useZodForm<ICurrencyExchangeFormValues>>;
} => {
	const t = useTranslations('system-admin.currency_exchange');
	const schema = getCurrencyExchangeFormSchema({t, isEdit: Boolean(initialValue)});
	const methods = useZodForm<ICurrencyExchangeFormValues>({
		inputSchema: schema
	});
	const {reset} = methods;

	useEffect(() => {
		if (!opened) return;
		if (!initialValue) {
			reset({
				from_currency: '',
				to_currency: '',
				exchange_rate: ''
			});

			return;
		}

		reset({
			from_currency: initialValue.from_currency?._id || '',
			to_currency: initialValue.to_currency?._id || '',
			exchange_rate: initialValue.exchange_rate ?? ''
		});
	}, [opened, initialValue, reset]);

	return {methods};
};
