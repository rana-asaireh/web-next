import {useEffect, useMemo, useState} from 'react';
import {useFormContext, UseFormSetValue, useWatch} from 'react-hook-form';
import {useTranslations, useLocale} from 'next-intl';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IKbOption} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {
	IHiringProgramFormData,
	IGenericFormulaHookReturn,
	IJobseekerField,
	IMatchingFormula
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getFormulaComparisonValuesSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	resolveEffectiveField,
	shouldShowComparisonValues,
	isEffectiveFieldUnchanged,
	buildComparisonValuesStaticOptions,
	buildComparisonValuesDropdownConfig,
	isPredefinedLookupKey,
	isCountryDependentDropdownKey,
	isDropdownFieldType
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';
import {IJobSeekerDataHubDocument} from '@users/_lib/models/jobseeker.interface';
import {useFieldArrayFieldConditionalUnregister} from '@bloovo/web-core/hooks';

/**
 * Hook for managing comparison values input in hiring program formula.
 *
 * This hook handles the complete lifecycle of the comparison values dropdown:
 * 1. Resolves the effective field (handles composite vs non-composite fields)
 * 2. Determines visibility based on relation and compare_from_job_post
 * 3. Builds appropriate options (static, API-based, or creatable)
 * 4. Generates the input schema
 *
 * ## Effective Field Resolution
 *
 * | Main Field Type | Sub-field Selected? | Effective Field |
 * |-----------------|---------------------|-----------------|
 * | None selected   | N/A                 | null            |
 * | Non-composite   | N/A                 | Main field      |
 * | Composite       | No                  | null            |
 * | Composite       | Yes                 | Sub-field       |
 *
 * ## Visibility Rules
 *
 * | Condition                        | Show? |
 * |----------------------------------|-------|
 * | No field selected                | No    |
 * | Composite, no sub-field selected | No    |
 * | relation === '$hasValue'         | No    |
 * | compare_from_job_post === true   | No    |
 * | All conditions pass              | Yes   |
 *
 * ## Options Source by Field Type
 *
 * | Field Type      | Options Source                         | Creatable? |
 * |-----------------|----------------------------------------|------------|
 * | dropdown_values | API (lookups or custom dropdown)       | No         |
 * | dropdown_list   | field.options[] (predefined)           | No         |
 * | text_input      | Saved values (update) / Empty (create) | Yes        |
 * | date            | Saved values (update) / Empty (create) | Yes        |
 * | number          | Saved values (update) / Empty (create) | Yes        |
 *
 * @param namePrefix - Form field path prefix (e.g., 'matching_formula.0')
 * @param formulaFieldIndex - Index of the formula item in the array
 * @param jobseekerFields - List of available jobseeker fields
 *
 * @returns show - Whether to render the comparison values input
 * @returns schema - InputSchema for the comparison values dropdown
 * @returns inputKey - Unique key for React rendering
 * @returns canShowComparisonValuesAndCountryDropDown - Whether country dropdown is needed
 * @returns countryValue - Current country selection
 * @returns setValue - Form setValue function for clearing values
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
	const [defaultMatchingFormulaItemValue, setDefaultMatchingFormulaItemValue] = useState<IMatchingFormula>();
	const locale = useLocale();

	useEffect(() => {
		if (formState.defaultValues) {
			const defaultFormulaData = formState.defaultValues?.matching_formula?.[formulaFieldIndex];
			setDefaultMatchingFormulaItemValue(defaultFormulaData as IMatchingFormula);
		}
	}, [formState.defaultValues]);

	// Watch form values for reactivity
	const [fieldValue, subFieldValue, relationValue, compareFromJobPost, countryValue] = useWatch({
		name: [
			`${namePrefix}.field`,
			`${namePrefix}.sub_field`,
			`${namePrefix}.relation`,
			`${namePrefix}.compare_from_job_post`,
			`${namePrefix}.country`
		]
	});

	// ============================================
	// Step 1: Resolve Effective Field
	// ============================================
	const effectiveFieldInfo = useMemo(
		() =>
			resolveEffectiveField({
				jobseekerFields,
				fieldValue,
				subFieldValue
			}),
		[jobseekerFields, fieldValue, subFieldValue, formulaFieldIndex]
	);

	const {
		field: effectiveField,
		fieldType,
		fieldOptions,
		dropdownValuesKey,
		isFromCompositeParent
	} = effectiveFieldInfo;

	// ============================================
	// Step 2: Determine Visibility
	// ============================================
	const canShowComparisonValues = useMemo(
		() =>
			shouldShowComparisonValues({
				effectiveField,
				relationValue,
				compareFromJobPost
			}),
		[effectiveField, relationValue, compareFromJobPost, formulaFieldIndex]
	);

	// ============================================
	// Step 3: Determine Field Characteristics
	// ============================================
	const isDropdownValuesType = fieldType === 'dropdown_values';
	const isCreatable = useMemo(() => !isDropdownFieldType(fieldType), [fieldType]);
	const isPredefinedLookup = useMemo(() => isPredefinedLookupKey(dropdownValuesKey), [dropdownValuesKey]);
	const isCountryDependentField = useMemo(
		() => isCountryDependentDropdownKey(dropdownValuesKey),
		[dropdownValuesKey]
	);

	// Whether country dropdown should be shown (for cities/universities)
	const canShowComparisonValuesAndCountryDropDown = canShowComparisonValues && isCountryDependentField;

	// ============================================
	// Step 4: Check if Field is Unchanged (for default values)
	// ============================================
	const isFieldUnchanged = useMemo(
		() =>
			isEffectiveFieldUnchanged({
				effectiveField,
				isFromCompositeParent,
				defaultFieldId: defaultMatchingFormulaItemValue?.field,
				defaultSubFieldKey: defaultMatchingFormulaItemValue?.sub_field
			}),
		[
			effectiveField,
			isFromCompositeParent,
			defaultMatchingFormulaItemValue?.field,
			defaultMatchingFormulaItemValue?.sub_field
		]
	);

	// ============================================
	// Step 5: Build Static Options
	// ============================================
	const staticOptions = useMemo(
		() =>
			buildComparisonValuesStaticOptions({
				isDropdownValuesType,
				fieldOptions,
				defaultComparisonValues: defaultMatchingFormulaItemValue?.value as string[] | undefined,
				isFieldUnchanged,
				isCreatable
			}),
		[isDropdownValuesType, fieldOptions, defaultMatchingFormulaItemValue?.value, isFieldUnchanged, isCreatable]
	);

	// ============================================
	// Step 6: Build Dropdown API Configuration
	// ============================================
	const dropdownConfig = useMemo(
		() =>
			buildComparisonValuesDropdownConfig({
				isDropdownValuesType,
				dropdownValuesKey,
				isPredefinedLookup,
				countryValue,
				isCountryDependentField
			}),
		[isDropdownValuesType, dropdownValuesKey, isPredefinedLookup, countryValue, isCountryDependentField]
	);

	// ============================================
	// Step 7: Build Options Transformer
	// ============================================
	const optionsTransformer = useMemo(() => {
		// Not needed for non-API dropdowns
		if (!isDropdownValuesType) return undefined;

		// System lookup - use lookups options transformer
		if (isPredefinedLookup) {
			return ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: 'job_seeker' as LookupsType,
					locale: locale.toUpperCase()
				});
		}

		// Custom dropdown - transform ES response format
		return ({data}: IKbOptionsCallBackParams): IKbOption[] => {
			const dataArray = data as IJobSeekerDataHubDocument[];

			return dataArray.map(({_id, ...item}) => ({
				id: _id,
				value: _id,
				label: getFieldTranslation({field: item, locale, translationKey: 'name'})
			}));
		};
	}, [isDropdownValuesType, isPredefinedLookup, locale]);

	// ============================================
	// Step 8: Build Input Schema
	// ============================================
	const comparisonValuesSchema = useMemo(() => {
		// Build input hint from field config
		const {custom_hint, custom_hint_variable} = effectiveField?.config || {};
		const inputHint = custom_hint
			? custom_hint_variable
				? `${tFieldsList(custom_hint)} ${custom_hint_variable}`
				: tFieldsList(custom_hint)
			: undefined;

		return getFormulaComparisonValuesSchema({
			t,
			namePrefix,
			options: staticOptions,
			isCreatable,
			dropdownConfig,
			inputHint,
			placeholder: effectiveField?.placeholder,
			optionsTransformer
		});
	}, [
		t,
		tFieldsList,
		namePrefix,
		staticOptions,
		isCreatable,
		dropdownConfig,
		effectiveField?.config,
		effectiveField?.placeholder,
		optionsTransformer
	]);

	// ============================================
	// Unregister on Visibility Change
	// ============================================
	// Unregister field when visibility changes from true to false
	// This prevents race condition during field array item deletion
	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.value`,
		show: canShowComparisonValues
	});

	useFieldArrayFieldConditionalUnregister({
		fieldName: `${namePrefix}.country`,
		show: canShowComparisonValuesAndCountryDropDown
	});

	// ============================================
	// Return Hook Values
	// ============================================
	return {
		show: canShowComparisonValues,
		canShowComparisonValuesAndCountryDropDown,
		countryValue,
		schema: comparisonValuesSchema,
		inputKey: effectiveField?.key || '',
		setValue
	};
};
