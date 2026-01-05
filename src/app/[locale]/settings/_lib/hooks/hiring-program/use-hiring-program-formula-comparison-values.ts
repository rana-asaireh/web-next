import {useMemo} from 'react';
import {useFormContext, UseFormSetValue, useWatch} from 'react-hook-form';
import {useTranslations, useLocale} from 'next-intl';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IKbOption} from '@bloovo/web-core/ui';
import {
	IHiringProgramFormData,
	IGenericFormulaHookReturn,
	IJobseekerField
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaComparisonValuesSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	findInputSchemaById,
	findSubFieldByKey,
	isCompositeType,
	isDropdownFieldType,
	isHasValueRelation
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {LOOKUPS_KEY_TO_API_MAP} from '@settings/_lib/constants/lookups.constant';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';

/**
 * Hook for managing comparison values input
 *
 * @description Consolidated hook that handles:
 * - Effective field resolution (composite vs non-composite)
 * - Visibility determination
 * - Options configuration building
 * - Schema generation
 *
 * ## Effective Field Resolution
 *
 * | Main Field Type | Sub-field Selected? | Effective Field | Result |
 * |-----------------|---------------------|-----------------|--------|
 * | None selected | N/A | null | No field to compare |
 * | Non-composite (e.g., "Skills") | N/A | Main field | Use main field directly |
 * | Composite (e.g., "Work Experience") | No | null | Waiting for sub-field |
 * | Composite | Yes (e.g., "Job Title") | Sub-field | Use sub-field |
 *
 * ## Visibility Rules
 *
 * | Condition | Show? |
 * |-----------|-------|
 * | No field selected | No |
 * | Composite, no sub-field selected | No |
 * | relation === '$hasValue' | No |
 * | compare_from_job_post === true | No |
 * | All conditions pass | Yes |
 *
 * ## Options Source by Field Type
 *
 * | Field Type | Options Source | API Call? | Creatable? |
 * |------------|----------------|-----------|------------|
 * | dropdown_values | API (based on dropdown_values_key) | Yes | No |
 * | dropdown_list | field.options[] (already loaded) | No | No |
 * | text_input, date, number | Free text (no options) | No | Yes |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param jobseekerFields - List of available jobseeker fields
 * @returns canShowComparisonValues - Whether to render the input
 * @returns comparisonValuesSchema - Schema for the multi-select input
 * @returns inputKey - Unique key for the input (for React key prop)
 */
export const useHiringProgramFormulaComparisonValues = ({
	namePrefix,
	formulaFieldIndex,
	jobseekerFields
}: {
	namePrefix: MatchingFormulaItemPath;
	jobseekerFields: IJobseekerField[];
	formulaFieldIndex: number;
}): IGenericFormulaHookReturn & {
	canShowComparisonValuesAndCountryDropDown: boolean;
	countryValue: string;
	setValue: UseFormSetValue<IHiringProgramFormData>;
} => {
	const t = useTranslations('hiring_program');
	const tFieldsList = useTranslations();
	const {formState, setValue} = useFormContext<IHiringProgramFormData>();
	const locale = useLocale();
	const [fieldValue, subFieldValue, relationValue, compareFromJobPost, countryValue] = useWatch({
		name: [
			`${namePrefix}.field`,
			`${namePrefix}.sub_field`,
			`${namePrefix}.relation`,
			`${namePrefix}.compare_from_job_post`,
			`${namePrefix}.country`
		]
	});
	// Step 1: Resolve effective field based on composite vs non-composite logic
	const {affectingField, affectingFieldType, affectingFieldOptions, dropdownValuesKey} = useMemo(() => {
		const selectedField = findInputSchemaById(jobseekerFields, fieldValue);

		// Scenario 1: No field selected yet
		if (!selectedField) {
			return {
				affectingField: null,
				affectingFieldType: undefined,
				affectingFieldOptions: undefined,
				dropdownValuesKey: undefined
			};
		}

		// Check if the selected main field is composite (has children/sub-fields)
		const isComposite = isCompositeType(selectedField);

		// Scenario 2: Composite field selected (e.g., "Work Experience", "Education History")
		// → Must use the selected sub-field, not the parent composite field
		if (isComposite) {
			const selectedSubField = findSubFieldByKey(selectedField, subFieldValue || '');

			return {
				affectingField: selectedSubField as IJobseekerField | null,
				affectingFieldType: selectedSubField?.type,
				affectingFieldOptions: selectedSubField?.options,
				dropdownValuesKey: selectedSubField?.dropdown_values_key
			};
		}

		// Scenario 3: Non-composite field selected (e.g., "First Name", "Age", "Skills")
		// → Use the main field directly
		return {
			affectingField: selectedField,
			affectingFieldType: selectedField.type,
			affectingFieldOptions: selectedField.options,
			dropdownValuesKey: selectedField.dropdown_values_key
		};
	}, [jobseekerFields, fieldValue, subFieldValue]);
	// Step 2: Determine visibility based on all conditions
	const canShowComparisonValues = useMemo(() => {
		// No effective field selected → Hidden
		if (!affectingField) return false;
		// Relation is $hasValue → Hidden (only checking existence)
		if (isHasValueRelation(relationValue)) return false;
		// Comparing from job post → Hidden (values come from job post)
		if (compareFromJobPost) return false;

		// All conditions pass → Visible
		return true;
	}, [affectingField, relationValue, compareFromJobPost]);

	// Step 3: Build options configuration based on field type
	const isDropdownValuesType = affectingFieldType === 'dropdown_values';
	const isCreatable = useMemo(() => !isDropdownFieldType(affectingFieldType), [affectingFieldType]);
	const canShowComparisonValuesAndCountryDropDown =
		canShowComparisonValues && ['cities', 'universities'].includes(dropdownValuesKey || '');
	// Static options for dropdown_list type
	const staticOptions = useMemo((): IKbOption[] => {
		// API type gets options from dropdownConfig, not here
		if (isDropdownValuesType) return [];

		// Get the initial saved formula data
		const defaultFormula = formState.defaultValues?.matching_formula?.[formulaFieldIndex];

		// Get the initial saved values (could be API IDs or user-created text)
		const createdOptions = defaultFormula?.value || [];

		// Check if current field has predefined options
		const isThereAffectingFieldOptions = !!affectingFieldOptions?.length;

		// Get the initial field key (sub_field for composite, field for non-composite)
		const initialFieldKey = defaultFormula?.sub_field || defaultFormula?.field;

		// Check if user changed the field from initial state
		const isFieldUnchanged = affectingField?.key === initialFieldKey;

		// Only use saved values as options if field hasn't changed (prevents stale API IDs)
		if (createdOptions.length > 0 && !isThereAffectingFieldOptions && isFieldUnchanged) {
			return stringArrayToKbOptions({values: createdOptions as string[]});
		}

		// No predefined options available
		if (!affectingFieldOptions) return [];

		// Use field's predefined options (dropdown_list type)
		return affectingFieldOptions.map(({_id, option}) => ({
			id: _id,
			value: _id,
			label: option
		}));
	}, [isDropdownValuesType, affectingFieldOptions, affectingField, formulaFieldIndex, formState.defaultValues]);

	// API config for dropdown_values type
	const dropdownConfig = useMemo(() => {
		if (!isDropdownValuesType || !dropdownValuesKey) return undefined;
		if (canShowComparisonValuesAndCountryDropDown && !countryValue) return undefined;

		const lookupValue = LOOKUPS_KEY_TO_API_MAP[
			dropdownValuesKey as keyof typeof LOOKUPS_KEY_TO_API_MAP
		] as LookupsValues;

		return {
			api: `${buildLookupUrl({
				lookupType: 'job_seeker' as LookupsType,
				lookupValue,
				queryString: ''
			})}${canShowComparisonValuesAndCountryDropDown ? `&country=${countryValue}` : ''}`
		};
	}, [
		isDropdownValuesType,
		dropdownValuesKey,
		countryValue,
		canShowComparisonValuesAndCountryDropDown,
		affectingField
	]);

	// Options transformer for dropdown_values type
	const optionsTransformer = useMemo(() => {
		if (!isDropdownValuesType) return undefined;

		return ({data}: IKbOptionsCallBackParams): IKbOption[] =>
			getLookupOptions({
				data,
				lookupType: 'job_seeker' as LookupsType,
				locale: locale.toUpperCase()
			});
	}, [isDropdownValuesType, locale]);

	// Step 4: Build schema
	const comparisonValuesSchema = useMemo(() => {
		const {custom_hint, custom_hint_variable} = affectingField?.config || {};
		const inputHint =
			custom_hint && custom_hint_variable ? tFieldsList(custom_hint, {value: custom_hint_variable}) : undefined;

		return getFormulaComparisonValuesSchema({
			t,
			namePrefix,
			options: staticOptions,
			isCreatable,
			dropdownConfig,
			inputHint,
			placeholder: affectingField?.placeholder,
			optionsTransformer
		});
	}, [namePrefix, staticOptions, isCreatable, dropdownConfig, affectingField, optionsTransformer]);

	return {
		show: canShowComparisonValues,
		canShowComparisonValuesAndCountryDropDown,
		countryValue,
		schema: comparisonValuesSchema,
		inputKey: affectingField?.key || '',
		setValue
	};
};
