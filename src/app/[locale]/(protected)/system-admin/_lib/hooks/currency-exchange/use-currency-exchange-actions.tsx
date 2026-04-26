'use client';

import {useState, useTransition} from 'react';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import type {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';
import type {
	ICurrencyExchangeActionType,
	ICurrencyExchangeFormValues,
	ICurrencyExchangeSettings,
	ISubmitCurrencyExchangeArgs,
	IUseCurrencyExchangeActionsReturn
} from '@system-admin/_lib/models/currency-exchange.interface';

export const useCurrencyExchangeActions = (): IUseCurrencyExchangeActionsReturn => {
	const t = useTranslations('currency_exchange');
	const {setErrors, resetErrors, error} = useError();
	const [editingItem, setEditingItem] = useState<ICurrencyExchangeSettings | undefined>(undefined);
	const [isOpenCreateModal, {open: openCreateModal, close: closeCreateModal}] = useDisclosure(false);
	const [isOpenEditModal, {open: openEditModal, close: closeEditModal}] = useDisclosure(false);
	const [isSubmitting, startTransition] = useTransition();
	const successMessageMap: Record<ICurrencyExchangeActionType['actionType'], () => string> = {
		create: () => t('created_successfully'),
		update: () => t('updated_successfully')
	};

	const currencyExchangeActions = ({
		id
	}: {
		id?: string;
	}): {
		create: (payload: ICurrencyExchangeFormValues) => Promise<void>;
		update: (payload: ICurrencyExchangeFormValues) => Promise<void>;
	} => ({
		create: async (payload) => {
			await kbFetch(CURRENCY_EXCHANGE_APIS.CREATE_CURRENCY_EXCHANGE, {
				method: 'POST',
				payload
			});
		},
		update: async (payload) => {
			if (!id) return;
			await kbFetch(CURRENCY_EXCHANGE_APIS.UPDATE_CURRENCY_EXCHANGE(id), {
				method: 'PUT',
				payload
			});
		}
	});

	const submitCurrencyExchange = async ({
		actionType,
		payload,
		closeModal,
		resetForm
	}: ISubmitCurrencyExchangeArgs): Promise<void> => {
		startTransition(async () => {
			try {
				resetErrors();

				const actions = currencyExchangeActions({id: payload._id});
				await actions[actionType](payload);
				showSuccessToast({message: successMessageMap[actionType]()});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [CURRENCY_EXCHANGE_APIS.GET_ALL_CURRENCY_EXCHANGE]
				});
				resetForm?.();
				closeModal?.();
			} catch (error) {
				setErrors(error as Errors);
			}
		});
	};

	const handleEditClick = (item: ICurrencyExchangeSettings): void => {
		setEditingItem(item);
		openEditModal();
	};

	return {
		isOpenCreateModal,
		openCreateModal,
		closeCreateModal,
		isOpenEditModal,
		handleEditClick,
		editingItem,
		isSubmitting,
		closeEditModal,
		submitCurrencyExchange,
		error,
		resetErrors
	};
};
