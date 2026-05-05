'use client';

import {useEffect} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLocale, useTranslations} from 'next-intl';
import {
	ICurrencyExchangeFormValues,
	IUseCurrencyExchangeFormParams,
	IUseCurrencyExchangeFormReturn
} from '@system-admin/_lib/models/currency-exchange.interface';
import {getCurrencyExchangeFormSchema} from '@system-admin/_lib/utils/currency-exchange.schema';

export const useCurrencyExchangeForm = ({
	opened,
	initialValue,
	actionType,
	submitCurrencyExchange,
	onClose,
	resetErrors
}: IUseCurrencyExchangeFormParams): IUseCurrencyExchangeFormReturn => {
	const t = useTranslations('currency_exchange');
	const locale = useLocale();
	const methods = useZodForm<ICurrencyExchangeFormValues>({
		inputSchema: getCurrencyExchangeFormSchema({t, isEdit: Boolean(initialValue), locale}),
		validateDependencyFields: true,
		mode: 'onChange'
	});
	const {reset} = methods;

	useEffect(() => {
		if (!opened) return;
		if (!initialValue) {
			reset({from_currency: '', to_currency: '', exchange_rate: ''});

			return;
		}
		reset({
			from_currency: initialValue.from_currency?._id || '',
			to_currency: initialValue.to_currency?._id || '',
			exchange_rate: Number.isFinite(initialValue.exchange_rate) ? initialValue.exchange_rate : ''
		});
	}, [opened, initialValue?._id, reset]);

	const handleCloseModal = (): void => {
		onClose();
		resetErrors();
	};

	const onSubmit = async (values: ICurrencyExchangeFormValues) => {
		const payload = actionType === 'update' && initialValue?._id ? {...values, _id: initialValue._id} : values;

		await submitCurrencyExchange({
			actionType,
			payload,
			closeModal: handleCloseModal,
			resetForm: actionType === 'create' ? reset : undefined
		});
	};

	return {methods, onSubmit, handleCloseModal};
};
