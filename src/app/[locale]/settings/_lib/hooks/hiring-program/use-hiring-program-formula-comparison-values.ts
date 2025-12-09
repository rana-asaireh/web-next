import {useMemo} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IKbOption} from '@bloovo/web-core/ui';
import {
	IHiringProgramFormData,
	IJobseekerField,
	IJobseekerFieldChild,
	IUseHiringProgramFormulaComparisonValuesReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaComparisonValuesSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	findFieldById,
	findSubFieldByKey,
	isCompositeType,
	isDropdownFieldType,
	isHasValueRelation
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {DROPDOWN_VALUES_KEY_TO_LOOKUP_API} from '@settings/_lib/constants/lookups.constant';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {useFormContext} from 'react-hook-form';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';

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
 * @param fieldValue - Watched field value from parent
 * @param subFieldValue - Watched sub-field value from parent
 * @param relationValue - Watched relation value from parent
 * @param compareFromJobPost - Watched compare_from_job_post value from parent
 * @returns showComparisonValues - Whether to render the input
 * @returns comparisonValuesSchema - Schema for the multi-select input
 * @returns inputKey - Unique key for the input (for React key prop)
 */
export const useHiringProgramFormulaComparisonValues = ({
	namePrefix,
	jobseekerFields,
	fieldValue,
	subFieldValue,
	relationValue,
	compareFromJobPost
}: {
	namePrefix: MatchingFormulaItemPath;
	jobseekerFields: IJobseekerField[];
	fieldValue?: string;
	subFieldValue?: string;
	relationValue?: string;
	compareFromJobPost?: boolean;
}): IUseHiringProgramFormulaComparisonValuesReturn => {
	const t = useTranslations('hiring_program');
	const {formState} = useFormContext<IHiringProgramFormData>();
	const locale = useLocale();

	// Step 1: Resolve effective field based on composite vs non-composite logic
	const {effectiveField, effectiveFieldType, effectiveFieldOptions, dropdownValuesKey} = useMemo(() => {
		const selectedField = findFieldById(jobseekerFields, fieldValue);

		// Scenario 1: No field selected yet
		if (!selectedField) {
			return {
				effectiveField: null,
				effectiveFieldType: undefined,
				effectiveFieldOptions: undefined,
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
				effectiveField: selectedSubField as IJobseekerFieldChild | null,
				effectiveFieldType: selectedSubField?.type,
				effectiveFieldOptions: selectedSubField?.options,
				dropdownValuesKey: selectedSubField?.dropdown_values_key
			};
		}

		// Scenario 3: Non-composite field selected (e.g., "First Name", "Age", "Skills")
		// → Use the main field directly
		return {
			effectiveField: selectedField,
			effectiveFieldType: selectedField.type,
			effectiveFieldOptions: selectedField.options,
			dropdownValuesKey: selectedField.dropdown_values_key
		};
	}, [jobseekerFields, fieldValue, subFieldValue]);

	// Step 2: Determine visibility based on all conditions
	const showComparisonValues = useMemo(() => {
		// No effective field selected → Hidden
		if (!effectiveField) return false;
		// Relation is $hasValue → Hidden (only checking existence)
		if (isHasValueRelation(relationValue)) return false;
		// Comparing from job post → Hidden (values come from job post)
		if (compareFromJobPost) return false;

		// All conditions pass → Visible
		return true;
	}, [effectiveField, relationValue, compareFromJobPost]);

	// Step 3: Build options configuration based on field type
	const isDropdownValuesType = effectiveFieldType === 'dropdown_values';
	const isCreatable = useMemo(() => !isDropdownFieldType(effectiveFieldType), [effectiveFieldType]);

	// Static options for dropdown_list type
	const staticOptions = useMemo((): IKbOption[] => {
		if (isDropdownValuesType) return [];
		const namePrefixParts = namePrefix.split('.');
		const formulaIndex = parseInt(namePrefixParts[1], 10);
		// if theres no effective field options, but there are created options, use those
		const createdOptions = formState.defaultValues?.matching_formula?.[formulaIndex]?.value || [];
		const isThereEffectiveFieldOptions = !!effectiveFieldOptions?.length;
		if (!!createdOptions.length && !isThereEffectiveFieldOptions) {
			return stringArrayToKbOptions({values: createdOptions as string[]});
		}
		if (!effectiveFieldOptions) return [];

		return effectiveFieldOptions.map((opt) => ({
			id: opt._id,
			value: opt._id,
			label: opt.option
		}));
	}, [isDropdownValuesType, effectiveFieldOptions]);

	// API config for dropdown_values type
	const dropdownConfig = useMemo(() => {
		if (!isDropdownValuesType || !dropdownValuesKey) return undefined;

		const lookupKey = DROPDOWN_VALUES_KEY_TO_LOOKUP_API[dropdownValuesKey];
		if (!lookupKey || !LOOKUP_LINKS[lookupKey]) return undefined;

		return {
			api: LOOKUP_LINKS[lookupKey]({
				lookupType: 'job_seeker' as LookupsType
			})
		};
	}, [isDropdownValuesType, dropdownValuesKey]);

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
	const comparisonValuesSchema = useMemo(
		() =>
			getFormulaComparisonValuesSchema({
				t,
				namePrefix,
				options: staticOptions,
				isCreatable,
				dropdownConfig,
				optionsTransformer
			}),
		[namePrefix, staticOptions, isCreatable, dropdownConfig, optionsTransformer]
	);

	return {
		showComparisonValues,
		comparisonValuesSchema,
		inputKey: effectiveField?.key || ''
	};
};
