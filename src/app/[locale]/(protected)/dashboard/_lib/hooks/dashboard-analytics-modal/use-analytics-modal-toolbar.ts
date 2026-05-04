import {useRef, useEffect} from 'react';
import {useForm} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {mapDropdownOptions} from '@dashboard/_lib/utils/dashboard-analytics-modal';
import {MODAL_SEARCH_FIELD} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {DASHBOARD_API} from '@dashboard/_lib/constants/dashboard-api.constants';
import {
	IUseAnalyticsModalToolbarArgs,
	IUseAnalyticsModalToolbar,
	InputChangeValue,
	FilterValues
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

export const useAnalyticsModalToolbar = ({
	schema,
	params,
	resolvedFilters,
	filterValues,
	onApplyFilters,
	onReset
}: IUseAnalyticsModalToolbarArgs): IUseAnalyticsModalToolbar => {
	const t = useTranslations('dashboard');
	const locale = useLocale();

	const methods = useForm<Record<string, string | number | boolean | null>>({
		defaultValues: {[MODAL_SEARCH_FIELD]: '', ...filterValues}
	});

	const prevFilterKeysCount = useRef(Object.keys(filterValues).length);
	useEffect(() => {
		const count = Object.keys(filterValues).length;
		if (count === 0 && prevFilterKeysCount.current > 0) {
			methods.reset({[MODAL_SEARCH_FIELD]: ''});
		}
		prevFilterKeysCount.current = count;
	}, [filterValues, methods]);

	const searchInputSchema = (() => {
		if (!schema?.search.show) return null;
		const {search} = schema;
		const isDropdown = search.type === 'dropdown';
		const placeholder = search.placeholderKey ? t(search.placeholderKey) : t('search');

		if (isDropdown) {
			const api =
				typeof search.api === 'function' ? search.api(params) : search.api || DASHBOARD_API.JOBS_TITLES_DEFAULT;

			return {
				name: MODAL_SEARCH_FIELD,
				inputType: INPUT_TYPE.DROPDOWN,
				placeholder,
				size: 'lg' as const,
				SWRConfig,
				searchable: true,
				clearable: true,
				dropdownConfig: {api},
				options: ({data}: {data?: unknown}) => mapDropdownOptions({data, locale, useLabelAsValue: true})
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
				label: undefined,
				outputDateFormatPattern: 'YYYY-MM-DD'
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
					if (filter.config?.options)
						return mapDropdownOptions({data: filter.config.options, locale, translateLabel: true, t});

					return [];
				}
			};
		}

		return {
			...common,
			inputType: INPUT_TYPE.SWITCH,
			label: t(filter.labelKey),
			size: 'sm' as const
		};
	});

	const handleSearchSubmit = (): void => {
		const values = methods.getValues();
		const searchVal = values[MODAL_SEARCH_FIELD];

		const formattedFilters: FilterValues = {};
		Object.keys(values).forEach((key) => {
			if (key === MODAL_SEARCH_FIELD) return;
			const val = values[key];
			formattedFilters[key] = (val as string | number | boolean | null) ?? null;
		});

		onApplyFilters(typeof searchVal === 'string' ? searchVal : '', formattedFilters);
	};

	const handleSearchTextChange = (_args: {inputName: string; inputValue?: InputChangeValue}): void => {
		return;
	};
	const handleFilterInputChange = (_args: {inputName: string; inputValue?: InputChangeValue}): void => {
		return;
	};

	const handleToolbarReset = (): void => {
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
