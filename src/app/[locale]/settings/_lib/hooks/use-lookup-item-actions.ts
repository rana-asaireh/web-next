'use client';

import {useState, useMemo} from 'react';
import {useParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {
	kbFetch,
	removeEmptyFields,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {formatLookupPayload, revalidateLookupsList} from '../utils/lookups';
import {
	ILookup,
	IUseLookupItemActionsReturn,
	IUseLookupValuesActionsProps
} from '../models/lookups.interface';
import {useError} from '@bloovo/web-core/hooks';
import {SETTINGS_LOOKUPS_API_LINKS} from '@settings/_lib/constants/api';
import {LookupsType, LookupsValues} from '../models/lookups.type';

const useLookupItemActions = ({
	item,
	schema,
	normalizeValue,
	listOrder = 'created_at:desc',
	t,
	close
}: IUseLookupValuesActionsProps): IUseLookupItemActionsReturn => {
	const {lookupType, lookupValue} =
		useParams<{lookupType: LookupsType; lookupValue: LookupsValues}>() ??
		{};
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const url = useMemo(
		() => `/${normalizeValue || lookupValue}`,
		[lookupValue, normalizeValue]
	);
	const revalidateUrl = useMemo(() => {
		const typeParam = lookupType ? `type=${lookupType}&limit=50` : '';

		return `${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${lookupValue}?${typeParam}&sort=${listOrder}`;
	}, [lookupValue, lookupType, listOrder]);

	/**
	 * Add new item
	 */
	const addItem = async ({
		fieldData
	}: {
		fieldData: FieldValues;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const payload = formatLookupPayload({
				fieldData: fieldData as ILookup,
				schema
			});
			removeEmptyFields({data: fieldData});

			await kbFetch(`${url}?type=${lookupType}`, {
				method: 'POST',
				body: JSON.stringify(payload)
			});

			await revalidateLookupsList({
				url: revalidateUrl
			});

			showSuccessToast({message: t('added_successfully')});
			close?.();
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

	/**
	 * Edit existing item
	 */
	const editItem = async ({
		id,
		fieldData
	}: {
		id: string;
		fieldData: FieldValues;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const payload = formatLookupPayload({
				fieldData: fieldData as ILookup,
				schema
			});
			removeEmptyFields({data: fieldData});

			await kbFetch(`${url}/${id}?type=${lookupType}`, {
				method: 'PUT',
				body: JSON.stringify({...payload, order: item?.order})
			});

			await revalidateLookupsList({
				url: revalidateUrl
			});

			showSuccessToast({message: t('updated_successfully')});
			close?.();
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

	/**
	 * Delete / Restore item
	 */
	const deleteItem = async ({
		id,
		restore = false
	}: {
		id: string;
		restore: boolean;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const deleteUrl = `${url}/${id}?type=${lookupType}&_restore=${Boolean(restore)}`;

			await kbFetch(deleteUrl, {method: 'DELETE'});

			await revalidateLookupsList({
				url: revalidateUrl
			});

			showSuccessToast({
				message: restore
					? t('restored_successfully')
					: t('deleted_successfully')
			});
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

	return {addItem, editItem, deleteItem, loading, error, url};
};

export default useLookupItemActions;
