'use client';

import {useState} from 'react';
import {useParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {
	convertSearchParamsToQueryString,
	kbFetch,
	removeEmptyFields,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {generateLookupPayload, revalidateLookupsList} from '../utils/lookups';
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
	listOrder = 'created_at:desc',
	normalizeValue,
	selectedItemId,
	searchParams,
	t,
	close
}: IUseLookupValuesActionsProps): IUseLookupItemActionsReturn => {
	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParams as Record<string, string | string[]>
	});
	const {lookupType, lookupValue} =
		useParams<{lookupType: LookupsType; lookupValue: LookupsValues}>() ??
		{};
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	const addItem = async ({
		fieldData
	}: {
		fieldData: FieldValues;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			removeEmptyFields({data: fieldData});

			await kbFetch(
				SETTINGS_LOOKUPS_API_LINKS.ADD_LOOKUP({
					lookupType,
					lookupValue: normalizeValue || lookupValue
				}),
				{
					method: 'POST',
					payload: generateLookupPayload({
						fieldData: fieldData as ILookup,
						schema
					})
				}
			);

			await revalidateLookupsList({
				lookupType,
				lookupValue: normalizeValue || lookupValue,
				listOrder,
				selectedItemId,
				queryString
			});

			showSuccessToast({message: t('added_successfully')});
			close?.();
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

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
			removeEmptyFields({data: fieldData});

			await kbFetch(
				SETTINGS_LOOKUPS_API_LINKS.EDIT_LOOKUP({
					id,
					lookupType,
					lookupValue: normalizeValue || lookupValue
				}),
				{
					method: 'PUT',
					payload: {
						...generateLookupPayload({
							fieldData: fieldData as ILookup,
							schema
						}),
						order: item?.order
					}
				}
			);

			await revalidateLookupsList({
				lookupType,
				lookupValue: normalizeValue || lookupValue,
				listOrder,
				selectedItemId,
				queryString
			});

			showSuccessToast({message: t('updated_successfully')});
			close?.();
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setLoading(false);
		}
	};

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
			const deleteUrl = SETTINGS_LOOKUPS_API_LINKS.DELETE_LOOKUP({
				id,
				lookupType,
				lookupValue: normalizeValue || lookupValue,
				restore: Boolean(restore)
			});

			await kbFetch(deleteUrl, {method: 'DELETE'});

			await revalidateLookupsList({
				lookupType,
				lookupValue: normalizeValue || lookupValue,
				listOrder,
				selectedItemId,
				queryString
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

	return {addItem, editItem, deleteItem, loading, error};
};

export default useLookupItemActions;
