import {useEffect, useState, type JSX} from 'react';
import {
	IFilterFieldAction,
	IJbPrimaryFiltersSchema
} from '@core/ui/components/jb-primary-filter/models/jb-primary-filter.interface';
import JbPrimaryFilterLabel from '@core/ui/components/jb-primary-filter/jb-primary-filter-label';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {
	IAggregationBucket,
	IAggregations
} from '@core/ui/components/models/elastic-search.interface';
import {useSearchParams} from 'next/navigation';
import {isEmptyQuery} from '@/core/utils/general';
import {
	enableAndSetMaxMin,
	getSpecificFilterAction
} from '../utils/jb-primary-filter';
import {FieldValues, UseFormResetField, UseFormWatch} from 'react-hook-form';
import {PRIMARY_FILTER_ACTIONS} from '@/core/constants/filter';
import {InputSchema} from '@core/ui/components/models/input-base.type';

const useSearchAggregations = ({
	aggregations,
	filtersSchema,
	watch,
	resetField
}: {
	aggregations?: IAggregations;
	filtersSchema: IJbPrimaryFiltersSchema[];
	watch: UseFormWatch<FieldValues>;
	resetField: UseFormResetField<FieldValues>;
}): {
	filterSchema: IJbPrimaryFiltersSchema[];
	handleSetLatestActiveFilter: ({
		filterName,
		filterSchema
	}: {
		filterName: string;
		filterSchema: InputSchema;
	}) => void;
} => {
	const searchParams = useSearchParams();
	const [filterSchema, setFilterSchema] =
		useState<IJbPrimaryFiltersSchema[]>(filtersSchema);
	const [filterAggregations, setFilterAggregations] = useState<
		IAggregations | undefined
	>(aggregations);
	const [latestActiveFilter, setLatestActiveFilter] = useState<{
		filterName: string;
		filterSchema: InputSchema;
	}>();

	// This is used for caching options for the latest active filter
	const [initialOptions, setInitialOptions] = useState<{
		[key: string]: {
			id: string;
			label: JSX.Element;
			value: string;
			count: number;
		}[];
	}>({});

	const latestActiveField = latestActiveFilter?.filterSchema;
	const latestActiveFieldName = latestActiveFilter?.filterName;
	const latestActiveFieldAffectedFields = (
		latestActiveField as IJbPrimaryFiltersSchema
	)?.affectedFields;

	useEffect(() => {
		handleResetAffectedFields({
			latestActiveFieldAffectedFields,
			filterSchema
		});
	}, [latestActiveFilter, searchParams]);

	useEffect(() => {
		if (aggregations) {
			setFilterAggregations(aggregations);
		}
	}, [aggregations]);

	useEffect(() => {
		if (filterAggregations) {
			updateSchemaWithAggregations();
		}
	}, [filterAggregations, latestActiveFilter]);

	const handleSetLatestActiveFilter = ({
		filterName,
		filterSchema
	}: {
		filterName: string;
		filterSchema: InputSchema;
	}): void => {
		setLatestActiveFilter({filterName, filterSchema});
	};

	const handleResetAffectedFields = ({
		latestActiveFieldAffectedFields,
		filterSchema
	}: {
		latestActiveFieldAffectedFields:
			| [
					{
						key: string;
						index: number;
					}
			  ]
			| undefined;
		filterSchema: IJbPrimaryFiltersSchema[];
	}) => {
		if (!latestActiveFieldAffectedFields) return;
		latestActiveFieldAffectedFields.forEach((field) => {
			const affectedField = filterSchema[field.index];
			if (field.key !== affectedField.name) return;
			const affectedFieldActions = affectedField.actions;
			if (!affectedFieldActions) return;
			const filterInputResetFieldAction = getSpecificFilterAction({
				actions: affectedFieldActions as IFilterFieldAction[],
				requiredActionName: PRIMARY_FILTER_ACTIONS.RESET_FIELD
			});
			if (!filterInputResetFieldAction) return;
			const affectingFieldName =
				filterInputResetFieldAction?.params?.affectingField;
			if (latestActiveFieldName === affectingFieldName) {
				resetField(field.key);
			}
		});
	};

	/**
	 * Update schema with aggregation data and initial options
	 */
	const updateSchemaWithAggregations = () => {
		if (!filtersSchema) return;

		const updatedSchema = filtersSchema.map((filter) =>
			updateFilterOptions(filter)
		);
		setFilterSchema(updatedSchema);
	};

	/**
	 * Check if the filter options should be populated based on filter type.
	 * @param filterType - type of the filter (e.g., checkbox, radio)
	 * @returns boolean - true if options should be filled, false otherwise.
	 */
	const hasOptionsToFill = ({filterType}: {filterType?: string}): boolean => {
		return (
			filterType === INPUT_TYPE.CHECKBOX ||
			filterType === INPUT_TYPE.RADIO
		);
	};

	/**
	 * Update options for a specific filter based on aggregation data
	 */
	const updateFilterOptions = (
		filter: IJbPrimaryFiltersSchema
	): IJbPrimaryFiltersSchema => {
		const filterName = filter.name;
		const aggregationData = filterAggregations?.[filterName];
		const isLatestActiveFilterFilled =
			latestActiveFieldName === filterName &&
			!searchParams.has(filterName);
		const filterActions = filter?.actions;
		const filterInputAction = getSpecificFilterAction({
			actions: filterActions as IFilterFieldAction[],
			requiredActionName: PRIMARY_FILTER_ACTIONS.ENABLE_AND_SET_MAX_MIN
		});

		if (
			aggregationData &&
			hasOptionsToFill({filterType: filter.inputType})
		) {
			const options = generateOptionsFromAggregation(
				filterName,
				aggregationData
			);

			if (isEmptyQuery({searchParams}) || isLatestActiveFilterFilled) {
				// If the query is empty, update options regardless of active filter
				updateInitialOptionsForNotActiveFilter(filterName, options);

				return handleFilterAction({
					filter: {...filter, options},
					filterInputAction: filterInputAction as IFilterFieldAction,
					watch
				});
			} else if (latestActiveFieldName === filterName) {
				const mergedOptions =
					getCachedOptionsWithSelectedOptionsCountUpdates(
						filterName,
						options
					);

				updateInitialOptionsForNotActiveFilter(
					filterName,
					mergedOptions
				);

				return handleFilterAction({
					filter: {...filter, options: mergedOptions},
					filterInputAction: filterInputAction as IFilterFieldAction,
					watch
				});
			} else {
				updateInitialOptionsForNotActiveFilter(filterName, options);

				return handleFilterAction({
					filter: {...filter, options},
					filterInputAction: filterInputAction as IFilterFieldAction,
					watch
				});
			}
		}

		return handleFilterAction({
			filter,
			filterInputAction: filterInputAction as IFilterFieldAction,
			watch
		});
	};

	/**
	 * Generate options from aggregation data
	 */
	const generateOptionsFromAggregation = (
		filterName: string,
		aggregationData?: IAggregationBucket
	) => {
		return (
			aggregationData?.buckets?.map(({key, doc_count, name, value}) => ({
				id: `${filterName}_${key}`,
				label: (
					<JbPrimaryFilterLabel
						label={name || value || key}
						subLabel={`(${doc_count >= 1000 ? '1000+' : doc_count})`}
					/>
				),
				value: key,
				count: doc_count
			})) || []
		);
	};

	/**
	 * Merge the new options with the initial options and update counts
	 */
	const getCachedOptionsWithSelectedOptionsCountUpdates = (
		filterName: string,
		newOptions: {
			id: string;
			label: JSX.Element;
			value: string;
			count: number;
		}[]
	): {
		id: string;
		label: JSX.Element;
		value: string;
		count: number;
	}[] => {
		const existingOptions = initialOptions[filterName] || [];

		const mergedOptions = mergeUpdatedSelectedOptionsWithInitialOptions(
			existingOptions,
			newOptions
		);

		return mergedOptions;
	};

	// will update initial options for not latest active filter
	const updateInitialOptionsForNotActiveFilter = (
		filterName: string,
		options: {
			id: string;
			label: JSX.Element;
			value: string;
			count: number;
		}[]
	): void => {
		setInitialOptions((prevOptions) => ({
			...prevOptions,
			[filterName]: options
		}));
	};

	/**
	 * Merge logic: update the counts from newOptions, keep selected options.
	 * @param existingOptions - the previously cached options
	 * @param newOptions - the new options from the aggregation
	 * @returns updated merged options with counts and labels updated
	 */
	const mergeUpdatedSelectedOptionsWithInitialOptions = (
		existingOptions: {
			id: string;
			label: JSX.Element;
			value: string;
			count: number;
		}[],
		newOptions: {
			id: string;
			label: JSX.Element;
			value: string;
			count: number;
		}[]
	): {
		id: string;
		label: JSX.Element;
		value: string;
		count: number;
	}[] => {
		if (existingOptions?.length) {
			return existingOptions.map((existingOption) => {
				const matchedNewOption = newOptions.find(
					(newOption) => newOption.value === existingOption.value
				);

				return matchedNewOption
					? {
						...existingOption,
						count: matchedNewOption?.count
					}
					: existingOption;
			});
		}

		return newOptions;
	};

	const handleFilterAction = ({
		filter,
		filterInputAction,
		watch
	}: {
		filter: IJbPrimaryFiltersSchema;
		filterInputAction: IFilterFieldAction;
		watch: UseFormWatch<FieldValues>;
	}): IJbPrimaryFiltersSchema => {
		const affectingField = filterInputAction?.params?.affectingField;
		if (!filterInputAction || !affectingField) return filter;

		return enableAndSetMaxMin({
			fieldValue:
				watch(affectingField) || searchParams?.get(affectingField),
			filter
		});
	};

	return {filterSchema, handleSetLatestActiveFilter};
};

export default useSearchAggregations;
