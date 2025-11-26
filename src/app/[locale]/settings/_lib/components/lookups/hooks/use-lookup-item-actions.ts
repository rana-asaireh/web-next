'use client';

import {useEffect, useState} from 'react';
import {useParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {
	kbFetch,
	removeEmptyFields,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {
	generateLookupPayload,
	revalidateLookupsList
} from '@settings/_lib/utils/lookups';
import {
	ILookup,
	IUseLookupItemActionsReturn,
	IUseLookupValuesActionsProps
} from '@settings/_lib/models/lookups.interface';
import {useError} from '@bloovo/web-core/hooks';
import {SETTINGS_LOOKUPS_API_LINKS} from '@settings/_lib/constants/api';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {Errors} from '@bloovo/web-core/models';
import {SHOW_ON_MAP_KEY} from '@settings/_lib/constants/lookups.constant';

const useLookupItemActions = ({
	item,
	schema,
	normalizeValue,
	t,
	close,
	reset
}: IUseLookupValuesActionsProps): IUseLookupItemActionsReturn => {
	const {lookupType, lookupValue} =
		useParams<{lookupType: LookupsType; lookupValue: LookupsValues}>() ??
		{};
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const isJobPostLookup = lookupType === 'job_post';

	useEffect(() => {
		if (item) {
			reset?.({
				...item,
				_id: item._id,
				show_on_map: item.show_on_map ? [SHOW_ON_MAP_KEY] : []
			});
		}
	}, [item]);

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
						schema,
						lookupValue: normalizeValue || lookupValue,
						isJobPostLookup
					})
				}
			);

			await revalidateLookupsList();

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
							schema,
							lookupValue: normalizeValue || lookupValue,
							isJobPostLookup
						}),
						order: item?.order
					}
				}
			);

			await revalidateLookupsList();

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

			await revalidateLookupsList();

			showSuccessToast({
				message: restore
					? t('restored_successfully')
					: t('deleted_successfully')
			});
		} catch (err) {
			showDangerToast({
				message: (err as Errors)?.errors[0]?.error?.message
			});
		} finally {
			setLoading(false);
		}
	};

	return {addItem, editItem, deleteItem, loading, error};
};

export default useLookupItemActions;
