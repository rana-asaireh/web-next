'use client';

import {useState, useMemo} from 'react';
import {useParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {
	kbFetch,
	removeEmptyFields,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {formatLookupPayload} from '../utils/lookups';
import {
	IElasticHit,
	IUseDropdownItemActionsReturn
} from '../models/lookups.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {InputSchema} from '@bloovo/web-core/ui';
import {SETTINGS_LOOKUPS_API_LINKS} from '@settings/_lib/constants/api';

const useDropdownItemActions = ({
	item,
	schema,
	normalizeValue,
	t,
	close
}: {
	item?: IElasticHit;
	schema?: InputSchema[];
	normalizeValue?: string;
	t: ITranslateFunction;
	close?: () => void;
}): IUseDropdownItemActionsReturn => {
	const {lookupType, lookupValue} = useParams() ?? {};
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const normalizedType = normalizeString({text: lookupType as string});
	const url = useMemo(
		() => `/${normalizeValue || lookupValue}`,
		[lookupValue, normalizeValue]
	);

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
				fieldData: fieldData as IElasticHit,
				schema
			});
			removeEmptyFields({data: fieldData});

			await kbFetch(`${url}?type=${normalizedType}`, {
				method: 'POST',
				body: JSON.stringify(payload)
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${normalizeValue || lookupValue}`
				],
				revalidate: true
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
				fieldData: fieldData as IElasticHit,
				schema
			});
			removeEmptyFields({data: fieldData});

			await kbFetch(`${url}/${id}?type=${normalizedType}`, {
				method: 'PUT',
				body: JSON.stringify({...payload, order: item?.order})
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${normalizeValue || lookupValue}`
				],
				revalidate: true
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
			const deleteUrl = `${url}/${id}?type=${normalizedType}&_restore=${Boolean(restore)}`;

			await kbFetch(deleteUrl, {method: 'DELETE'});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${SETTINGS_LOOKUPS_API_LINKS.GET_LOOKUPS}/${normalizeValue || lookupValue}`
				],
				revalidate: true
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

export default useDropdownItemActions;
