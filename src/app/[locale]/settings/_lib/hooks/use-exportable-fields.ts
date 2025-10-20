'use client';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IExportableFieldsResponse,
	IUseExportableFieldsReturn
} from '../models/exportable-fields.interface';
import {EXPORTABLE_FIELDS_API_LINKS} from '../constants/api';

/**
 * Custom hook to fetch exportable field templates for job customization.
 *
 * Returns separated includedList and excludedList based on `is_exportable`.
 *
 * @param params - Object containing type.
 * @returns {IUseExportableFieldsReturn}
 */
export const useExportableFields = ({
	type
}: {
	type: string;
}): IUseExportableFieldsReturn => {
	const fieldsApi = `${EXPORTABLE_FIELDS_API_LINKS.GET_EXPORTABLE_FIELDS}?type=${type}&sort=order:asc&status=active&limit=4000`;

	const {
		data: fieldsResponse,
		isLoading: isLoadingFields,
		error: fieldsError
	} = useKbFetch<IExportableFieldsResponse>({url: fieldsApi});

	/** Split docs into included/excluded lists based on is_exportable flag */
	const includedList =
		fieldsResponse?.docs?.filter((field) => field.is_exportable) || [];

	const excludedList =
		fieldsResponse?.docs?.filter((field) => !field.is_exportable) || [];

	return {
		includedList,
		excludedList,
		isLoadingFields,
		fieldsError
	};
};
