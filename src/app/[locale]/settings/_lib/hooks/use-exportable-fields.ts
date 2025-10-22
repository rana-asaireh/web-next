'use client';

import {useCallback, useEffect, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IExportableField,
	IExportableFieldsResponse,
	IUseExportableFieldsReturn
} from '@settings/_lib/models/exportable-fields.interface';
import {EXPORTABLE_FIELDS_API_LINKS} from '@settings/_lib/constants/api';

/**
 * @description
 * Enhanced version of useExportableFields:
 * - Fetches data from API (like before)
 * - Manages local states (includedList, excludedList)
 *
 * This makes it easy to:
 *   Reorder fields (handled by other hook)
 *   Move between included/excluded
 *   Save updated state to API later
 */
export const useExportableFields = ({
	type
}: {
	type: string;
}): IUseExportableFieldsReturn => {
	const fieldsApi = `${EXPORTABLE_FIELDS_API_LINKS.GET_EXPORTABLE_FIELDS}?type=${type}&status=active&limit=4000`;

	const {
		data,
		isLoading: isLoadingFields,
		error
	} = useKbFetch<IExportableFieldsResponse>({url: fieldsApi});

	const fetchedIncluded = data?.docs?.filter((f) => f.is_exportable) || [];
	const fetchedExcluded = data?.docs?.filter((f) => !f.is_exportable) || [];

	const [includedList, setIncludedList] = useState<IExportableField[]>([]);
	const [excludedList, setExcludedList] = useState<IExportableField[]>([]);

	useEffect(() => {
		if (data?.docs) {
			setIncludedList(fetchedIncluded);
			setExcludedList(fetchedExcluded);
		}
	}, [data]);

	const handleReorder = useCallback(
		(newItems: IExportableField[], isIncluded = true) => {
			const reordered = newItems.map((f, i) => ({...f, order: i + 1}));
			if (isIncluded) setIncludedList(reordered);
			else setExcludedList(reordered);
		},
		[]
	);

	return {
		includedList,
		excludedList,
		error,
		isLoadingFields,
		setIncludedList,
		setExcludedList,
		handleReorder
	};
};
