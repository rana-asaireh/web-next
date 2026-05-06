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
import {getIncludedAndExcludedJobCustomizationFields} from '@system-admin/_lib/utils/customization';

export const useJobCustomization = ({t, type}: {t: ITranslateFunction; type: string}): IUseJobCustomizationReturn => {
	const [includedList, setIncludedList] = useState<IExportableField[]>([]);
	const [excludedList, setExcludedList] = useState<IExportableField[]>([]);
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
		const {includedFields, excludedFields} = getIncludedAndExcludedJobCustomizationFields({
			fields: data.docs,
			disabledFieldsMap
		});
		setIncludedList(includedFields);
		setExcludedList(excludedFields);
	}, [data, disabledFieldsMap]);

	const toggleIncludedFieldDisabled = (fieldId: string, value: boolean): void => {
		setIncludedList((prev) => prev.map((item) => (item._id === fieldId ? {...item, disabled: value} : item)));
	};

	const updateCustomization = async (): Promise<void> => {
		try {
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
		}
	};

	return {
		includedList,
		excludedList,
		setIncludedList,
		setExcludedList,
		toggleIncludedFieldDisabled,
		isLoadingFields,
		error,
		updateCustomization
	};
};
