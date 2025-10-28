'use client';

import {useEffect, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	kbFetch,
	showSuccessToast,
	showDangerToast
} from '@bloovo/web-core/utils';
import {
	IExportableField,
	IExportableFieldsResponse,
	IUseExportableFieldsReturn
} from '@settings/_lib/models/exportable-fields.interface';
import {EXPORTABLE_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {ITranslateFunction} from '@bloovo/web-core/models';

/**
 * @description
 * useExportableFields
 * - Fetches exportable fields from API
 * - Manages included/excluded lists
 * - Supports reordering and saving updates
 */
export const useExportableFields = ({
	type,
	t
}: {
	type: string;
	t: ITranslateFunction;
}): IUseExportableFieldsReturn => {
	const [includedList, setIncludedList] = useState<IExportableField[]>([]);
	const [excludedList, setExcludedList] = useState<IExportableField[]>([]);
	const [isSavingChanges, setIsSavingChanges] = useState(false);
	const exportableFieldsApi = `${EXPORTABLE_FIELDS_API_LINKS.GET_EXPORTABLE_FIELDS}?type=${type}&status=active&limit=4000&sort=order:asc`;

	const {
		data,
		isLoading: isLoadingFields,
		error
	} = useKbFetch<IExportableFieldsResponse>({url: exportableFieldsApi});

	const fetchedIncludedFields =
		data?.docs?.filter((item) => item.is_exportable) || [];
	const fetchedExcludedFields =
		data?.docs?.filter((item) => !item.is_exportable) || [];

	useEffect(() => {
		if (data?.docs) {
			setIncludedList(fetchedIncludedFields);
			setExcludedList(fetchedExcludedFields);
		}
	}, [data]);

	const handleReorder = (newItems: IExportableField[], isIncluded = true) => {
		const reordered = newItems.map((field, index) => ({
			...field,
			order: index + 1
		}));
		if (isIncluded) setIncludedList(reordered);
		else setExcludedList(reordered);
	};

	const updateExportableFields = async () => {
		try {
			setIsSavingChanges(true);

			const fields = [...includedList, ...excludedList];

			await kbFetch(
				EXPORTABLE_FIELDS_API_LINKS.UPDATE_EXPORTABLE_FIELDS,
				{
					method: 'PUT',
					payload: {fields}
				}
			);

			showSuccessToast({
				message: t('updated_successfully_message')
			});
		} catch {
			showDangerToast({message: t('failed_to_update_message')});
		} finally {
			setIsSavingChanges(false);
		}
	};

	return {
		includedList,
		excludedList,
		error,
		isLoadingFields,
		isSavingChanges,
		setIncludedList,
		setExcludedList,
		handleReorder,
		updateExportableFields
	};
};
