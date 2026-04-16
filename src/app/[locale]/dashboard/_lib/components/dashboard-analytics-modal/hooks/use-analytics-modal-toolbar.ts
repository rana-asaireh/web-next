'use client';

import {useRef, useEffect} from 'react';
import {useForm} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {mapDropdownOptions} from '@dashboard/_lib/utils/dashboard-analytics-modal';
import {MODAL_SEARCH_FIELD} from '@dashboard/_lib/constants/dashboard-analytics-modal.constants';
import {
	IUseAnalyticsModalToolbarArgs,
	IUseAnalyticsModalToolbar,
	InputChangeValue
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

export const useAnalyticsModalToolbar = ({
	schema,
	params,
	resolvedFilters,
	filterValues,
	onSearch,
	onFilterChange,
	onReset
}: IUseAnalyticsModalToolbarArgs): IUseAnalyticsModalToolbar => {
	const t = useTranslations('dashboard');
	const locale = useLocale();
	const searchTextRef = useRef('');

	const methods = useForm<Record<string, string | number | boolean | null>>({
		defaultValues: {[MODAL_SEARCH_FIELD]: '', ...filterValues}
	});

	const prevFilterKeysCount = useRef(Object.keys(filterValues).length);
	useEffect(() => {
		const count = Object.keys(filterValues).length;
		if (count === 0 && prevFilterKeysCount.current > 0) {
			methods.reset({[MODAL_SEARCH_FIELD]: ''});
			searchTextRef.current = '';
		}
		prevFilterKeysCount.current = count;
	}, [filterValues, methods]);

	const searchInputSchema = (() => {
		if (!schema?.search.show) return null;

		const isDropdown = schema.search.type === 'dropdown';
		const placeholder = schema.search.placeholderKey ? t(schema.search.placeholderKey) : t('search');

		if (isDropdown) {
			const api =
				typeof schema.search.api === 'function'
					? schema.search.api(params)
					: schema.search.api || '/dashboard/jobs-titles?limit=200';

			return {
				name: MODAL_SEARCH_FIELD,
				inputType: INPUT_TYPE.DROPDOWN,
				placeholder,
				size: 'lg' as const,
				SWRConfig,
				searchable: true,
				clearable: true,
				dropdownConfig: {api},
				options: ({data}: {data?: unknown}) => mapDropdownOptions({data, locale})
			};
		}

		return {
			name: MODAL_SEARCH_FIELD,
			inputType: INPUT_TYPE.TEXT,
			placeholder,
			size: 'lg' as const
		};
	})();

	const filterSchema = resolvedFilters.map((filter) => {
		const common = {
			name: filter.key,
			size: 'lg' as const,
			placeholder: t(filter.labelKey),
			clearable: true
		};

		if (filter.type === 'date') {
			return {
				...common,
				inputType: INPUT_TYPE.DATE_PICKER,
				label: undefined
			};
		}

		if (filter.type === 'dropdown') {
			return {
				...common,
				inputType: INPUT_TYPE.DROPDOWN,
				label: undefined,
				SWRConfig,
				...filter.config,
				options: ({data}: {data?: unknown}) => {
					if (data) return mapDropdownOptions({data, locale});
					if (filter.config?.options) return mapDropdownOptions({data: filter.config.options, locale});

					return [];
				}
			};
		}

		return {
			...common,
			inputType: INPUT_TYPE.SWITCH,
			label: t(filter.labelKey),
			size: 'md' as const
		};
	});

	const handleSearchTextChange = ({
		inputName,
		inputValue
	}: {
		inputName: string;
		inputValue?: InputChangeValue;
	}): void => {
		if (inputName === MODAL_SEARCH_FIELD) searchTextRef.current = inputValue != null ? String(inputValue) : '';
	};

	const handleSearchSubmit = (): void => {
		onSearch(searchTextRef.current);
	};

	const handleFilterInputChange = ({
		inputName,
		inputValue
	}: {
		inputName: string;
		inputValue?: InputChangeValue;
	}): void => {
		if (inputValue == null) {
			onFilterChange(inputName, null);

			return;
		}
		if (inputValue instanceof Date) {
			onFilterChange(inputName, inputValue.toISOString().split('T')[0]);

			return;
		}
		if (typeof inputValue === 'string' || typeof inputValue === 'number' || typeof inputValue === 'boolean') {
			onFilterChange(inputName, inputValue);

			return;
		}
		onFilterChange(inputName, null);
	};

	const handleToolbarReset = (): void => {
		searchTextRef.current = '';
		methods.reset({[MODAL_SEARCH_FIELD]: ''});
		onReset();
	};

	return {
		methods,
		searchInputSchema,
		filterSchema,
		handleSearchTextChange,
		handleSearchSubmit,
		handleFilterInputChange,
		handleToolbarReset
	};
};
