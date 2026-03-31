'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast, getFieldTranslation} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import type {Errors} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';
import type {
	ICurrencyExchangeFormValues,
	ICurrencyExchangeSettings
} from '@system-admin/_lib/models/currency-exchange.interface';
import {useLocale} from 'next-intl';

export const useCurrencyExchangeActions = (): {
	isOpenCreateModal: boolean;
	openCreateModal: () => void;
	closeCreateModal: () => void;
	isOpenEditModal: boolean;
	openEditModal: (item: ICurrencyExchangeSettings) => void;
	closeEditModal: () => void;
	editingItem?: ICurrencyExchangeSettings;
	isSubmitting: boolean;
	createCurrencyExchange: (payload: ICurrencyExchangeFormValues) => Promise<void>;
	updateCurrencyExchange: (args: {id: string; payload: ICurrencyExchangeFormValues}) => Promise<void>;
} => {
	const t = useTranslations('system-admin.currency_exchange');
	const locale = useLocale();
	const {setErrors, resetErrors} = useError();
	const [editingItem, setEditingItem] = useState<ICurrencyExchangeSettings | undefined>(undefined);
	const [isOpenCreateModal, {open: openCreateModal, close: closeCreateModal}] = useDisclosure(false);
	const [isOpenEditModal, {open: openEditModalBase, close: closeEditModalBase}] = useDisclosure(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const revalidateList = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [CURRENCY_EXCHANGE_APIS.GET_ALL]
		});
	};

	const openEditModal = (item: ICurrencyExchangeSettings) => {
		setEditingItem(item);
		openEditModalBase();
	};
	const closeEditModal = () => {
		setEditingItem(undefined);
		closeEditModalBase();
	};

	const createCurrencyExchange = async (payload: ICurrencyExchangeFormValues) => {
		try {
			setIsSubmitting(true);
			resetErrors();
			await kbFetch(CURRENCY_EXCHANGE_APIS.CREATE, {
				method: 'POST',
				payload
			});
			showSuccessToast({message: t('created_successfully')});
			await revalidateList();
			closeCreateModal();
		} catch (e) {
			setErrors(e as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	const updateCurrencyExchange = async ({id, payload}: {id: string; payload: ICurrencyExchangeFormValues}) => {
		try {
			setIsSubmitting(true);
			resetErrors();
			await kbFetch(CURRENCY_EXCHANGE_APIS.UPDATE(id), {
				method: 'PUT',
				payload
			});
			const name = `${getFieldTranslation({locale, field: editingItem?.from_currency})} - ${getFieldTranslation({
				locale,
				field: editingItem?.to_currency
			})}`;
			showSuccessToast({message: t('updated_successfully', {name})});
			await revalidateList();
			closeEditModal();
		} catch (e) {
			setErrors(e as Errors);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		isOpenCreateModal,
		openCreateModal,
		closeCreateModal,
		isOpenEditModal,
		openEditModal,
		closeEditModal,
		editingItem,
		isSubmitting,
		createCurrencyExchange,
		updateCurrencyExchange
	};
};
