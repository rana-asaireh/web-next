import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {getUniqueOptions} from '@core/utils/dropdown';
import {useCallback, useState} from 'react';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {LANGUAGES} from '@core/models/core.type';
import {useLocale} from 'next-intl';
import {IJbDropdownByApiItem} from '@core/ui/components/jb-dropdown-by-api/model/jb-dropdown-interface';
import {IShouldTriggerApiToGetMissedSelectOptions} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {UserType} from '@users/_lib/models/user.type';
import {LOOKUP_TYPES} from '@core/ui/components/jb-inputs/jb-lookup/constants/constants';

const useManageMissedSelectOptions = ({
	apiKey,
	lookupType = LOOKUP_TYPES.JOB_POST as UserType
}: {
	apiKey?: string;
	lookupType?: UserType;
}): {
	missingValueFromOption?: IJbOption[];
	checkIfValueAreMissingFromSelectOptionsAndPopulatedSelectedOptionsFromApi: ({
		options,
		value,
		populatedSelectedOptionsFromApi,
		onValueMissingFromOptions
	}: {
		options: IJbOption[];
		value: string | string[];
		populatedSelectedOptionsFromApi?: IJbOption[];
		onValueMissingFromOptions?: (newValue: string[]) => Promise<void>;
	}) => void;
	checkAndAddSelectedOptionsToSchemaOptions: ({
		selectedOptionsObject,
		schemaOptions,
		value,
		setOptions
	}: {
		selectedOptionsObject: IJbOption[];
		schemaOptions: IJbOption[];
		value: string | string[];
		setOptions: (
			value: ((prevState: IJbOption[]) => IJbOption[]) | IJbOption[]
		) => void;
	}) => void;
	memoizedOnValueMissingFromOptions: (newValue: string[]) => Promise<void>;
	getMissedValueFromOptions({
		value
	}: {
		value: string[];
	}): Promise<IJbDropdownByApiItem[]>;
} => {
	const locale = useLocale().toUpperCase();
	const [missingValueFromOption, setMissingValueFromOption] =
		useState<IJbOption[]>();

	const shouldTriggerApiToGetMissedSelectOptions = ({
		checkIfValueExistInGivenOptions,
		options,
		populatedSelectedOptionsFromApi,
		value
	}: IShouldTriggerApiToGetMissedSelectOptions) => {
		const doesValueExistInDropdownOptions = checkIfValueExistInGivenOptions(
			{
				options,
				value
			}
		);
		const doesValueExistInSelectedOptions = checkIfValueExistInGivenOptions(
			{
				options: populatedSelectedOptionsFromApi,
				value
			}
		);

		return (
			value &&
			options?.length &&
			!doesValueExistInDropdownOptions &&
			!doesValueExistInSelectedOptions
		);
	};

	const checkIfValueExistInGivenOptions = ({
		options,
		value
	}: {
		options?: IJbOption[];
		value: string | string[];
	}) => {
		return options?.some((option) => option?.value === value);
	};

	const checkIfValueAreMissingFromSelectOptionsAndPopulatedSelectedOptionsFromApi =
		({
			options,
			value,
			populatedSelectedOptionsFromApi,
			onValueMissingFromOptions
		}: {
			options: IJbOption[];
			value: string | string[];
			populatedSelectedOptionsFromApi?: IJbOption[];
			onValueMissingFromOptions?: (newValue: string[]) => Promise<void>;
		}): void => {
			// Check if There is a value that is not in the options and is not in lookup info object.
			if (
				onValueMissingFromOptions &&
				!Array.isArray(value) &&
				shouldTriggerApiToGetMissedSelectOptions({
					checkIfValueExistInGivenOptions,
					options,
					value,
					populatedSelectedOptionsFromApi
				})
			) {
				onValueMissingFromOptions([value]);
			}
			if (Array.isArray(value)) {
				const missingValuesFrom = value.filter((val) =>
					shouldTriggerApiToGetMissedSelectOptions({
						checkIfValueExistInGivenOptions,
						options,
						value: val,
						populatedSelectedOptionsFromApi
					})
				);
				if (onValueMissingFromOptions && missingValuesFrom.length) {
					onValueMissingFromOptions(missingValuesFrom);
				}
			}
		};

	const checkAndAddSelectedOptionsToSchemaOptions = ({
		selectedOptionsObject,
		schemaOptions,
		value,
		setOptions
	}: {
		selectedOptionsObject: IJbOption[];
		schemaOptions: IJbOption[];
		value: string | string[];
		setOptions: (
			value: ((prevState: IJbOption[]) => IJbOption[]) | IJbOption[]
		) => void;
	}): void => {
		selectedOptionsObject = selectedOptionsObject.filter((option) =>
			Array.isArray(value) ? value.includes(option.id) : Boolean(value)
		);

		const uniqueOptionsArray = getUniqueOptions({
			selectOptions: selectedOptionsObject,
			additionalOptionsToAdd: schemaOptions
		});

		setOptions([
			...(Array.isArray(schemaOptions) ? schemaOptions : []),
			...uniqueOptionsArray
		]);
	};

	const getApiUrl = ({value}: {value: string[]}): string =>
		`${apiKey}/by-ids?_id=${value.join('&_id=')}`;

	const memoizedOnValueMissingFromOptions = useCallback(
		async (newValue: string[]) => {
			const data = await jbFetch<ITranslatedEntity[]>(
				`${getApiUrl({value: newValue})}&type=${lookupType}`
			);
			const missingOptions = data?.map(({translations, name, _id}) => {
				return {
					label:
						translations?.[locale as LANGUAGES]?.[lookupType] ||
						name,
					id: _id,
					value: _id
				};
			});
			setMissingValueFromOption(missingOptions);
		},
		[]
	);

	const getMissedValueFromOptions = async ({
		value
	}: {
		value: string[];
	}): Promise<IJbDropdownByApiItem[]> => {
		return await jbFetch<IJbDropdownByApiItem[]>(`${getApiUrl({value})}`);
	};

	return {
		missingValueFromOption,
		checkAndAddSelectedOptionsToSchemaOptions,
		checkIfValueAreMissingFromSelectOptionsAndPopulatedSelectedOptionsFromApi,
		memoizedOnValueMissingFromOptions,
		getMissedValueFromOptions
	};
};

export default useManageMissedSelectOptions;
