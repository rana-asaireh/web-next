import {useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {FieldValues, UseFormSetValue, UseFormReset} from 'react-hook-form';
import {
	IJbPrimaryFiltersSchema,
	IUseUpdateQueryParamsPayload
} from '../models/jb-primary-filter.interface';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {isEmptyQuery} from '@/core/utils/general';
import {KEYS_TO_RESET_ON_RESET_FIELD_ACTION} from '@/core/constants/filter';

const clearQueryParams = ({
	params,
	queryParams
}: {
	params: string[];
	queryParams: URLSearchParams;
}): void => {
	params.forEach((param) => {
		queryParams.delete(param);
	});
};

const getFieldToResetKeys = ({
	fieldKey,
	keys
}: {
	fieldKey: string;
	keys: {key: string; params: string[]}[];
}):
	| {
			key: string;
			params: string[];
	  }
	| undefined => {
	return keys.find(({key}) => key === fieldKey);
};

const updateQueryParams = ({
	searchParams,
	values,
	keysToReset
}: {
	searchParams: URLSearchParams;
	values: FieldValues;
	keysToReset?: {key: string; params: string[]}[];
}): URLSearchParams => {
	const queryParams = new URLSearchParams(searchParams.toString());

	Object.entries(values).forEach(([key, value]) => {
		queryParams.delete(key);

		if (Array.isArray(value)) {
			handleArrayValues(queryParams, key, value);
		} else if (value) {
			queryParams.set(key, value.toString());
		} else if (keysToReset?.some((item) => item.key === key) && !value) {
			const itemToReset = getFieldToResetKeys({
				fieldKey: key,
				keys: keysToReset
			});
			clearQueryParams({
				params: itemToReset?.params as string[],
				queryParams
			});
		}
	});

	return queryParams;
};

const handleArrayValues = (
	queryParams: URLSearchParams,
	key: string,
	value: unknown[]
) => {
	if (isNumberRange(value)) {
		handleNumberRange(queryParams, key, value);

		return;
	}

	if (isDateRange(value)) {
		handleDateRange(queryParams, key, value);

		return;
	}

	value.forEach((val) => {
		if (typeof val === 'string') {
			queryParams.append(key, val);
		}
	});
};

const isNumberRange = (value: unknown[]): value is [number, number] => {
	return (
		value.length === 2 &&
		typeof value[0] === 'number' &&
		typeof value[1] === 'number'
	);
};

const isDateRange = (value: unknown[]): value is [Date, Date] => {
	if (!value[0] && !value[1]) return true;

	return (
		value.length === 2 &&
		value[0] instanceof Date &&
		value[1] instanceof Date
	);
};

const handleNumberRange = (
	queryParams: URLSearchParams,
	key: string,
	value: [number, number]
) => {
	queryParams.set(`${key}From`, value[0].toString());
	queryParams.set(`${key}To`, value[1].toString());
};

const handleDateRange = (
	queryParams: URLSearchParams,
	key: string,
	value: [Date, Date]
) => {
	if (!value[0] && !value[1]) {
		queryParams.delete(`${key}From`);
		queryParams.delete(`${key}To`);

		return;
	}
	queryParams.set(`${key}From`, value[0].toISOString());
	queryParams.set(`${key}To`, value[1].toISOString());
};

const initValues = ({
	fields,
	searchParams,
	setValue
}: {
	fields: IJbPrimaryFiltersSchema[];
	searchParams: URLSearchParams;
	setValue: UseFormSetValue<FieldValues>;
}): void => {
	fields?.forEach(({inputType, name, multiselect}) => {
		const paramValues = searchParams.getAll(name);
		const fromValue = searchParams.get(`${name}From`);
		const toValue = searchParams.get(`${name}To`);
		switch (inputType) {
			case INPUT_TYPE.RANGE_SLIDER:
				if (fromValue && toValue) {
					setValue(name, [Number(fromValue), Number(toValue)]);
				}
				break;

			case INPUT_TYPE.DATE_PICKER:
				if (fromValue && toValue) {
					setValue(name, [new Date(fromValue), new Date(toValue)]);
				}
				break;

			case INPUT_TYPE.SELECT: {
				if (paramValues?.length) {
					setValue(name, multiselect ? paramValues : paramValues[0]);
				}
				break;
			}
			case INPUT_TYPE.CHECKBOX:
				if (paramValues.length > 0) {
					setValue(name, paramValues);
				}
				break;

			default:
				if (paramValues.length > 0) {
					setValue(name, paramValues[0]);
				}
				break;
		}
	});
};

const resetFields = (fields: IJbPrimaryFiltersSchema[]): FieldValues => {
	const resetValues: FieldValues = {};

	fields?.forEach(({inputType, name}) => {
		switch (inputType) {
			case INPUT_TYPE.RANGE_SLIDER:
			case INPUT_TYPE.DATE:
			case INPUT_TYPE.SELECT:
			case INPUT_TYPE.CHECKBOX:
				resetValues[name] = [];
				break;

			default:
				resetValues[name] = '';
				break;
		}
	});

	return resetValues;
};

export const resetQueryParams = ({
	router,
	reset
}: {
	router: AppRouterInstance;
	reset: UseFormReset<FieldValues>;
}): void => {
	const clearedQueryParams = new URLSearchParams();
	router.replace(`?${clearedQueryParams.toString()}`, {scroll: false});
	reset();
};

/**
 * Handles updates to the URL query parameters based on form field values and navigates using the provided router instance.
 *
 * @param {Object} params - The parameters for handling URL query changes.
 * @param {URLSearchParams} params.searchParams - The current URLSearchParams object representing the query parameters in the URL.
 * @param {FieldValues} params.values - The form values that will be used to update the query parameters. Each key-value pair in this object corresponds to a query parameter that needs to be updated.
 * @param {AppRouterInstance} params.router - The Next.js router instance used for navigation. It is responsible for replacing the current URL with the updated query parameters.
 * @param {boolean} [params.resetPage=false] - A flag indicating whether to reset the pagination to the first page. If set to true, the 'page' query parameter will be set to '1'.
 *
 * @returns {void} This function does not return a value. It updates the URL query parameters and navigates accordingly.
 *
 * @example
 * // Example usage:
 * handleUrlQueryChanges({
 *   searchParams: new URLSearchParams(window.location.search),
 *   values: { category: 'books', sort: 'price_asc' },
 *   router: nextRouter,
 *   resetPage: true
 * });
 */
export const handleUrlQueryChanges = ({
	searchParams,
	values,
	router,
	resetPage = false
}: {
	searchParams: URLSearchParams;
	values: FieldValues;
	router: AppRouterInstance;
	resetPage?: boolean;
}): void => {
	const queryParams = updateQueryParams({
		searchParams,
		values,
		keysToReset: KEYS_TO_RESET_ON_RESET_FIELD_ACTION
	});

	// Check if queryParams only contains the 'page' parameter and its value is not '1'
	const doesQueryParamContainOnlyPageAndNotEqualsOne =
		queryParams.has('page') &&
		queryParams.get('page') !== '1' &&
		isEmptyQuery({searchParams: queryParams});

	// Reset the page to 1 only if the above condition is not met
	if (
		resetPage &&
		!!queryParams.toString() &&
		queryParams.has('page') &&
		!doesQueryParamContainOnlyPageAndNotEqualsOne
	) {
		queryParams.set('page', '1');
	}
	router.replace(`?${queryParams.toString()}`, {scroll: false});
};

const useUpdateQueryParams = ({
	watch,
	setValue,
	reset,
	fields,
	updateOnSubmit = false
}: IUseUpdateQueryParamsPayload): void => {
	const router = useRouter();
	const searchParams = useSearchParams();

	useEffect(() => {
		initValues({fields, searchParams, setValue});
	}, []);

	useEffect(() => {
		if (!updateOnSubmit) {
			const subscription = watch((values: FieldValues) => {
				handleUrlQueryChanges({
					searchParams,
					values,
					router,
					resetPage: true
				});
			});

			return () => subscription.unsubscribe();
		}
	}, [searchParams]);

	useEffect(() => {
		if (isEmptyQuery({searchParams})) {
			reset(resetFields(fields));
		}
	}, [searchParams, reset]);
};

export default useUpdateQueryParams;
