'use client';

import {useEffect, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {CUSTOMIZATION_APIS} from '@system-admin/_lib/constants/apis';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {
	IFieldCustomizationResponse,
	IUseJobCustomizationReturn
} from '@system-admin/_lib/models/customization.interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useJobCustomization = ({t, type}: {t: ITranslateFunction; type: string}): IUseJobCustomizationReturn => {
	const [includedList, setIncludedList] = useState<IExportableField[]>([]);
	const [excludedList, setExcludedList] = useState<IExportableField[]>([]);
	const [isSavingChanges, setIsSavingChanges] = useState(false);
	const {
		data,
		isLoading: isLoadingFields,
		error
	} = useKbFetch<IFieldCustomizationResponse>({
		url: `${CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION}?type=${type}&status=active&limit=4000&sort=order:asc`
	});
	const {data: disabledFieldsMap} = useKbFetch<Record<string, boolean>>({
		url: `${CUSTOMIZATION_APIS.GET_DISABLED_FIELDS}?type=${type}`
	});

	useEffect(() => {
		if (!data?.docs) return;
		const fetchedIncludedFields = data?.docs
			?.filter((field) => !!field.is_visible)
			.map((field) => {
				return {
					...field,
					is_exportable: true,
					disabled: disabledFieldsMap?.[field.name] ?? !!field.disabled
				};
			});
		const fetchedExcludedFields = data?.docs
			?.filter((field) => !field.is_visible)
			.map((field) => {
				return {
					...field,
					is_exportable: false,
					disabled: disabledFieldsMap?.[field.name] ?? !!field.disabled
				};
			});
		setIncludedList(fetchedIncludedFields);
		setExcludedList(fetchedExcludedFields);
	}, [data, disabledFieldsMap]);

	const toggleIncludedFieldDisabled = (fieldId: string, value: boolean): void => {
		setIncludedList((prev) => prev.map((item) => (item._id === fieldId ? {...item, disabled: value} : item)));
	};

	const updateCustomization = async (): Promise<void> => {
		try {
			setIsSavingChanges(true);
			const disabledList = [...includedList, ...excludedList].filter((field) => field.disabled);
			await kbFetch(CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION, {
				method: 'PUT',
				payload: {type, includedList, excludedList, disabledList}
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION, CUSTOMIZATION_APIS.GET_DISABLED_FIELDS]
			});
			showSuccessToast({message: t('updated_successfully_message')});
		} catch {
			showDangerToast({message: t('failed_to_update_message')});
		} finally {
			setIsSavingChanges(false);
		}
	};

	return {
		includedList,
		excludedList,
		setIncludedList,
		setExcludedList,
		toggleIncludedFieldDisabled,
		isLoadingFields,
		isSavingChanges,
		error,
		updateCustomization
	};
};
