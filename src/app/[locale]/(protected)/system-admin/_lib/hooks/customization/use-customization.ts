'use client';

import {useEffect, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {CUSTOMIZATION_APIS} from '@system-admin/_lib/constants/apis';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {IFieldCustomizationResponse, IUseCustomizationReturn} from '@system-admin/_lib/models/customization.interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useCustomization = ({t, type}: {t: ITranslateFunction; type: string}): IUseCustomizationReturn => {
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

	useEffect(() => {
		if (!data?.docs) return;
		const fetchedIncludedFields =
			data?.docs?.filter((field) => !!field.is_visible).map((field) => ({...field, is_exportable: true})) || [];
		const fetchedExcludedFields =
			data?.docs?.filter((field) => !field.is_visible).map((field) => ({...field, is_exportable: false})) || [];
		setIncludedList(fetchedIncludedFields);
		setExcludedList(fetchedExcludedFields);
	}, [data]);

	const updateCustomization = async (): Promise<void> => {
		try {
			setIsSavingChanges(true);
			await kbFetch(CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION, {
				method: 'PUT',
				payload: {type, includedList, excludedList}
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION]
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
		isLoadingFields,
		isSavingChanges,
		error,
		updateCustomization
	};
};
