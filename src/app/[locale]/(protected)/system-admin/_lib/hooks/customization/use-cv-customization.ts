'use client';

import {useEffect, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {CUSTOMIZATION_APIS} from '@system-admin/_lib/constants/apis';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {
	IFieldCustomizationResponse,
	IUseCvCustomizationReturn
} from '@system-admin/_lib/models/customization.interface';
import {CV_CUSTOMIZATION_TYPE} from '@system-admin/_lib/constants/constants';

export const useCvCustomization = ({t}: {t: ITranslateFunction}): IUseCvCustomizationReturn => {
	const [includedList, setIncludedList] = useState<IExportableField[]>([]);
	const [excludedList, setExcludedList] = useState<IExportableField[]>([]);
	const [isSavingChanges, setIsSavingChanges] = useState(false);
	const {
		data,
		isLoading: isLoadingFields,
		error
	} = useKbFetch<IFieldCustomizationResponse>({
		url: `${CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION}?type=${CV_CUSTOMIZATION_TYPE}&status=active&limit=4000&sort=order:asc`
	});
	const fetchedIncludedFields =
		data?.docs?.filter((field) => !!field.is_visible).map((field) => ({...field, is_exportable: true})) || [];
	const fetchedExcludedFields =
		data?.docs?.filter((field) => !field.is_visible).map((field) => ({...field, is_exportable: false})) || [];

	useEffect(() => {
		if (data?.docs) {
			setIncludedList(fetchedIncludedFields);
			setExcludedList(fetchedExcludedFields);
		}
	}, [data]);

	const updateCvCustomization = async (): Promise<void> => {
		try {
			setIsSavingChanges(true);
			await kbFetch(CUSTOMIZATION_APIS.FIELD_CUSTOMIZATION, {
				method: 'PUT',
				payload: {includedList, excludedList}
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
		updateCvCustomization
	};
};
