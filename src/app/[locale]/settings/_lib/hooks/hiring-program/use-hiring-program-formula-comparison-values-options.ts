import {useMemo} from 'react';
import {useLocale} from 'next-intl';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {IKbOption} from '@bloovo/web-core/ui';
import {
	IUseHiringProgramFormulaComparisonValuesOptionsProps,
	IUseHiringProgramFormulaComparisonValuesOptionsReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {isDropdownFieldType} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';

/**
 * Hook for building comparison values options configuration
 *
 * @description Builds the options configuration based on the effective field type.
 * Handles both static options (dropdown_list) and API-based options (dropdown_values).
 *
 * ## Scenarios
 *
 * | Field Type | Static Options | API Config | Creatable | Extended Relations |
 * |------------|---------------|------------|-----------|-------------------|
 * | dropdown_values | Empty | API URL with transformer | false | Only if with_order=true |
 * | dropdown_values (education_levels) | Empty | API URL with transformer | false | true (ordered) |
 * | dropdown_values (experience_levels) | Empty | API URL with transformer | false | true (ordered) |
 * | dropdown_values (with_order=true) | Empty | API URL with transformer | false | true (ordered) |
 * | dropdown_list | From field.options | undefined | false | false |
 * | text_input | Empty | undefined | true | false |
 * | date | Empty | undefined | true | true |
 * | number (isFloat) | Empty | undefined | true | true |
 *
 * ## Extended Relations Note
 * Extended relation options (<, >, >=, <=) are enabled for:
 * - Number fields (isFloat=true)
 * - Date fields
 * - Ordered dropdown fields: education_levels, experience_levels, or config.with_order=true
 *
 * @example
 * // Scenario: dropdown_values field (e.g., "Skills")
 * staticOptions = []
 * dropdownConfig = { api: "/settings/lookups/skills?type=job_seeker" }
 * optionsTransformer = (data) => getLookupOptions(data)
 * isCreatable = false
 *
 * @example
 * // Scenario: dropdown_values with order (e.g., "Education Level")
 * // Note: Ordered dropdowns enable extended relation options (<, >, >=, <=)
 * staticOptions = []
 * dropdownConfig = { api: "/settings/lookups/education_levels?type=job_seeker" }
 * optionsTransformer = (data) => getLookupOptions(data)
 * isCreatable = false
 *
 * @example
 * // Scenario: dropdown_list field (e.g., "Gender")
 * staticOptions = [{ id: "1", value: "1", label: "Male" }, ...]
 * dropdownConfig = undefined
 * optionsTransformer = undefined
 * isCreatable = false
 *
 * @example
 * // Scenario: text_input field (e.g., "First Name")
 * staticOptions = []
 * dropdownConfig = undefined
 * optionsTransformer = undefined
 * isCreatable = true
 *
 * @param effectiveFieldType - The type of the effective field (dropdown_values, text_input, etc.)
 * @param effectiveFieldOptions - Static options from field.options (for dropdown_list)
 * @param dropdownValuesKey - API key for dropdown_values type fields
 * @returns staticOptions - Array of IKbOption for dropdown_list type
 * @returns dropdownConfig - API config for dropdown_values type
 * @returns optionsTransformer - Function to transform API response to IKbOption[]
 * @returns isCreatable - Whether free text input is allowed
 */
export const useHiringProgramFormulaComparisonValuesOptions = ({
	effectiveFieldType,
	effectiveFieldOptions,
	dropdownValuesKey
}: IUseHiringProgramFormulaComparisonValuesOptionsProps): IUseHiringProgramFormulaComparisonValuesOptionsReturn => {
	const locale = useLocale();

	// Derive: isCreatable (false for dropdown types, true otherwise)
	// → Dropdown fields must select from predefined options
	// → Text, date, number fields allow free text entry
	const isCreatable = useMemo(() => !isDropdownFieldType(effectiveFieldType), [effectiveFieldType]);

	// Check if field type is dropdown_values (needs API call)
	const isDropdownValuesType = effectiveFieldType === 'dropdown_values';

	// Build static options for dropdown_list type
	// → Only populated for dropdown_list fields with existing options
	// → Empty for dropdown_values (options come from API) and text/date/number fields
	const staticOptions = useMemo((): IKbOption[] => {
		// Scenario: dropdown_values or no options → return empty array
		if (isDropdownValuesType || !effectiveFieldOptions) return [];

		// Scenario: dropdown_list → transform field.options to IKbOption format
		return effectiveFieldOptions.map((opt) => ({
			id: opt._id,
			value: opt._id,
			label: opt.option
		}));
	}, [isDropdownValuesType, effectiveFieldOptions]);

	// Build API config for dropdown_values type
	// → Uses lookups API to fetch options dynamically
	// → Undefined for non-dropdown_values fields
	const dropdownConfig = useMemo(() => {
		// Scenario: Not dropdown_values or no key → no API config needed
		if (!isDropdownValuesType || !dropdownValuesKey) return undefined;

		// Scenario: dropdown_values → build API URL using LOOKUP_LINKS
		return {
			api: LOOKUP_LINKS?.[dropdownValuesKey?.toUpperCase() as keyof typeof LOOKUP_LINKS]({
				lookupType: 'job_seeker' as LookupsType
			})
		};
	}, [isDropdownValuesType, dropdownValuesKey]);

	// Build options transformer for dropdown_values type
	// → Transforms API response to IKbOption[] format
	// → Uses getLookupOptions utility with locale for translations
	const optionsTransformer = useMemo(() => {
		// Scenario: Not dropdown_values → no transformer needed
		if (!isDropdownValuesType) return undefined;

		// Scenario: dropdown_values → return transformer function
		return ({data}: IKbOptionsCallBackParams): IKbOption[] =>
			getLookupOptions({
				data,
				lookupType: 'job_seeker' as LookupsType,
				locale: locale.toUpperCase()
			});
	}, [isDropdownValuesType, locale]);

	return {
		staticOptions,
		dropdownConfig,
		isCreatable,
		optionsTransformer
	};
};
