import {
	IJobseekerField,
	IJobseekerFieldOption,
	IEffectiveFieldInfo,
	IIsEffectiveFieldUnchangedParams,
	IBuildComparisonValuesStaticOptionsParams,
	IBuildComparisonValuesDropdownConfigParams,
	IFieldTypeInfo
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {
	COMPOSITE_TYPE,
	DATE_TYPE,
	HAS_VALUE_KEY,
	RELATION_OPTIONS_DEFAULT,
	RELATION_OPTIONS_EXTENDED,
	RELATION_OPTIONS_BASE,
	COUNTRY_DEPENDENT_DROPDOWN_KEYS
} from '@settings/_lib/constants/hiring-program.constants';
import {LOOKUPS_KEY_TO_API_MAP} from '@settings/_lib/constants/lookups.constant';
import {buildLookupUrl} from '@settings/_lib/utils/lookups';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {IKbOption} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {stringArrayToKbOptions} from '@bloovo/web-core/utils';
import {CUSTOM_DROPDOWN_API} from '@settings/_lib/constants/api';

// ============================================
// Field Lookup Helpers (SRP: single purpose)
// ============================================

/**
 * Find a jobseeker field by its ID
 */
export const findInputSchemaById = (fields: IJobseekerField[], id?: string): IJobseekerField | undefined =>
	fields.find((field) => field._id === id);

/**
 * Find a sub-field (child) by its key within a parent field
 */
export const findSubFieldByKey = (field: IJobseekerField | undefined, key: string): IJobseekerField | undefined =>
	field?.children?.find((child) => child.key === key);

// ============================================
// Type Check Helpers (Small Functions)
// ============================================

/**
 * Check if a field is of composite type
 */
export const isCompositeType = (field?: IJobseekerField): boolean => field?.type === COMPOSITE_TYPE;

/**
 * Check if relation is '$hasValue'
 */
export const isHasValueRelation = (relation?: string): boolean => relation === HAS_VALUE_KEY;

/**
 * Check if field type is 'date'
 */
export const isDateType = (type?: string): boolean => type === DATE_TYPE;

/**
 * Check if field type is dropdown (dropdown_values or dropdown_list)
 */
export const isDropdownFieldType = (type?: string): boolean => type === 'dropdown_values' || type === 'dropdown_list';

// ============================================
// Field Type Info Extraction (SRP)
// ============================================

/**
 * Extract type info from a main field
 */
export const getFieldTypeInfo = (field?: IJobseekerField): IFieldTypeInfo => ({
	fieldType: field?.type,
	isFloat: field?.validations?.isFloat,
	dropdownValuesKey: field?.dropdown_values_key,
	hasOrder: field?.config?.with_order
});

/**
 * Extract type info from a sub-field (child)
 */
export const getSubFieldTypeInfo = (subField?: IJobseekerField): IFieldTypeInfo => ({
	fieldType: subField?.type,
	isFloat: subField?.validations?.isFloat,
	dropdownValuesKey: subField?.dropdown_values_key,
	hasOrder: subField?.config?.with_order
});

// ============================================
// Options Builders (SRP: single purpose)
// ============================================

/**
 * Build sub-field options from composite field children
 * Filters out UPLOAD type children
 */
export const buildSubFieldOptions = (field?: IJobseekerField): IKbOption[] => {
	if (!field?.children) return [];

	return field.children
		.filter((child) => child.type !== 'UPLOAD')
		.map((child) => ({id: child.key, value: child.key, label: child.label}));
};

/**
 * Checks if a field type should show extended relation options (comparison operators)
 */
export const shouldShowExtendedRelations = ({
	fieldType,
	isFloat,
	dropdownValuesKey,
	hasOrder
}: {
	fieldType?: string;
	isFloat?: boolean;
	dropdownValuesKey?: string;
	hasOrder?: boolean;
}): boolean => {
	// Number fields
	if (isFloat) return true;
	// Date fields
	if (fieldType === 'date') return true;

	// Dropdown with order (education levels, experience levels, etc.)
	if (fieldType === 'dropdown_values') {
		const orderedDropdowns = ['education_levels', 'experience_levels'];
		if (dropdownValuesKey && orderedDropdowns.includes(dropdownValuesKey)) {
			return true;
		}
		if (hasOrder) return true;
	}

	return false;
};

/**
 * Returns the relation options based on field state and type
 *
 * @param showDefaultOnly - When true, returns only $hasValue (no field selected)
 * @param showExtended - When true, returns extended options (numbers, dates, ordered dropdowns)
 */
export const getRelationOptions = ({
	t,
	showExtended = false,
	showDefaultOnly = false
}: {
	t: ITranslateFunction;
	showExtended?: boolean;
	showDefaultOnly?: boolean;
}): IKbOption[] => {
	let options: IKbOption[];

	if (showDefaultOnly) {
		options = RELATION_OPTIONS_DEFAULT;
	} else if (showExtended) {
		options = RELATION_OPTIONS_EXTENDED;
	} else {
		options = RELATION_OPTIONS_BASE;
	}

	return options.map((opt) => ({
		...opt,
		label: opt.id === HAS_VALUE_KEY ? t('has_value') : opt.label
	}));
};

export const formatJobseekerFieldsToKbOptions = (fields: IJobseekerField[]): IKbOption[] => {
	return (
		fields?.map(({_id, label}) => ({
			id: _id,
			value: _id,
			label: label
		})) || []
	);
};

export const getOptionsThatsMakeSubFieldRequired = (): string[] => {
	// Relations that require value input when sub-field is selected
	return RELATION_OPTIONS_EXTENDED.filter((opt) => opt.value !== HAS_VALUE_KEY).map((opt) => opt.value as string);
};

// ============================================
// Comparison Values Utility Functions
// ============================================

/**
 * Resolves the effective field for comparison values.
 *
 * This function determines which field should be used for building comparison
 * values options based on the field selection state:
 *
 * | Main Field Type | Sub-field Selected? | Effective Field | Result               |
 * |-----------------|---------------------|-----------------|----------------------|
 * | None selected   | N/A                 | null            | No field to compare  |
 * | Non-composite   | N/A                 | Main field      | Use main field       |
 * | Composite       | No                  | null            | Waiting for sub-field|
 * | Composite       | Yes                 | Sub-field       | Use sub-field        |
 *
 */
export const resolveEffectiveField = ({
	jobseekerFields,
	fieldValue,
	subFieldValue
}: {
	jobseekerFields: IJobseekerField[];
	fieldValue?: string;
	subFieldValue?: string;
}): IEffectiveFieldInfo => {
	// Find the selected main field by ID
	const selectedMainField = findInputSchemaById(jobseekerFields, fieldValue);

	// Scenario 1: No field selected yet
	if (!selectedMainField) {
		return {
			field: null,
			fieldType: undefined,
			fieldOptions: undefined,
			dropdownValuesKey: undefined,
			isFromCompositeParent: false,
			fieldIdentifier: undefined
		};
	}

	// Check if the selected main field is composite (has children/sub-fields)
	const isComposite = isCompositeType(selectedMainField);

	// Scenario 2: Composite field selected (e.g., "Work Experience", "Education History")
	// Must use the selected sub-field, not the parent composite field
	if (isComposite) {
		const selectedSubField = findSubFieldByKey(selectedMainField, subFieldValue || '');

		// Sub-field not selected yet - cannot determine effective field
		if (!selectedSubField) {
			return {
				field: null,
				fieldType: undefined,
				fieldOptions: undefined,
				dropdownValuesKey: undefined,
				isFromCompositeParent: true,
				fieldIdentifier: undefined
			};
		}

		// Sub-field selected - use it as the effective field
		return {
			field: selectedSubField,
			fieldType: selectedSubField.type,
			fieldOptions: selectedSubField.options,
			dropdownValuesKey: selectedSubField.dropdown_values_key,
			isFromCompositeParent: true,
			// For composite sub-fields, the identifier is the 'key' property
			fieldIdentifier: selectedSubField.key
		};
	}

	// Scenario 3: Non-composite field selected (e.g., "First Name", "Age", "Skills")
	// Use the main field directly
	return {
		field: selectedMainField,
		fieldType: selectedMainField.type,
		fieldOptions: selectedMainField.options,
		dropdownValuesKey: selectedMainField.dropdown_values_key,
		isFromCompositeParent: false,
		// For non-composite fields, the identifier is the '_id' property
		fieldIdentifier: selectedMainField._id
	};
};

/**
 * Determines if the comparison values input should be visible.
 *
 * The comparison values input is hidden when:
 * - No effective field has been resolved (field not selected or composite without sub-field)
 * - relation === '$hasValue' (only checking for existence, no value comparison needed)
 * - compare_from_job_post === true (values will come from job post, not manual input)
 *
 */
export const shouldShowComparisonValues = ({
	effectiveField,
	relationValue,
	compareFromJobPost
}: {
	effectiveField: IJobseekerField | null;
	relationValue?: string;
	compareFromJobPost?: boolean;
}): boolean => {
	// No effective field selected → Hidden
	if (!effectiveField) return false;

	// Relation is $hasValue → Hidden (only checking existence, no value needed)
	if (isHasValueRelation(relationValue)) return false;

	// Comparing from job post → Hidden (values come from job post)
	if (compareFromJobPost) return false;

	// All conditions pass → Visible
	return true;
};

/**
 * Checks if the current effective field matches the initially saved field.
 *
 * Used to determine if default values should be used as options in update mode.
 * If the user has changed the field, we should NOT use default values.
 *
 * CRITICAL: Different comparison for composite vs non-composite:
 * - Composite sub-fields: compare by 'key' (defaultSubFieldKey)
 * - Non-composite fields: compare by '_id' (defaultFieldId)
 */
export const isEffectiveFieldUnchanged = ({
	effectiveField,
	isFromCompositeParent,
	defaultFieldId,
	defaultSubFieldKey
}: IIsEffectiveFieldUnchangedParams): boolean => {
	if (!effectiveField) return false;

	if (isFromCompositeParent) {
		return effectiveField.key === defaultSubFieldKey;
	} else {
		return effectiveField._id === defaultFieldId;
	}
};

/**
 * Builds static options for the comparison values dropdown.
 *
 * Options source priority:
 * 1. dropdown_values type → returns [] (options come from API)
 * 2. Field has predefined options (dropdown_list) → use field.options[]
 * 3. Creatable field in update mode → convert default values to options
 * 4. Otherwise → empty array
 */
export const buildComparisonValuesStaticOptions = ({
	isDropdownValuesType,
	fieldOptions,
	defaultComparisonValues,
	isFieldUnchanged,
	isCreatable
}: IBuildComparisonValuesStaticOptionsParams): IKbOption[] => {
	if (isDropdownValuesType) {
		return [];
	}

	const hasPredefinedOptions = fieldOptions && fieldOptions.length > 0;
	if (hasPredefinedOptions) {
		return mapFieldOptionsToKbOptions(fieldOptions);
	}

	// Creatable field with default values in update mode
	const hasDefaultValues = defaultComparisonValues && defaultComparisonValues.length > 0;
	if (isCreatable && isFieldUnchanged && hasDefaultValues) {
		return stringArrayToKbOptions({values: defaultComparisonValues});
	}

	return [];
};

/**
 * Maps field options (IJobseekerFieldOption[]) to IKbOption[] format.
 *
 * @internal Helper function for buildComparisonValuesStaticOptions
 */
const mapFieldOptionsToKbOptions = (options: IJobseekerFieldOption[]): IKbOption[] => {
	return options.map(({_id, option}) => ({
		id: _id,
		value: _id,
		label: option
	}));
};

/**
 * Checks if a dropdown_values_key is a predefined system lookup.
 *
 * Predefined lookups use the lookups API (e.g., skills, countries, education_levels).
 * Custom dropdowns use the /drop-downs?q= API.
 *
 */
export const isPredefinedLookupKey = (dropdownValuesKey?: string): boolean => {
	if (!dropdownValuesKey) return false;

	return dropdownValuesKey in LOOKUPS_KEY_TO_API_MAP;
};

/**
 * Checks if a field's dropdown_values_key requires country selection.
 *
 * Fields like 'cities' and 'universities' are country-dependent and
 * require a country to be selected before loading options.
 */
export const isCountryDependentDropdownKey = (dropdownValuesKey?: string): boolean => {
	if (!dropdownValuesKey) return false;

	return COUNTRY_DEPENDENT_DROPDOWN_KEYS.includes(
		dropdownValuesKey as (typeof COUNTRY_DEPENDENT_DROPDOWN_KEYS)[number]
	);
};

/**
 * Builds the dropdown API configuration for dropdown_values type fields.
 *
 * This function determines the appropriate API endpoint based on:
 * - Whether the dropdown_values_key is a predefined system lookup
 * - Whether the field is country-dependent (cities, universities)
 *
 * API Sources:
 * | dropdown_values_key     | isPredefinedLookup | API Used           |
 * |-------------------------|--------------------|--------------------|
 * | skills, countries, etc. | true               | Lookups API        |
 * | custom_dropdown_xyz     | false              | Custom Dropdown API|
 * | cities, universities    | true (+ country)   | Lookups API + filter|
 *
 */
export const buildComparisonValuesDropdownConfig = ({
	isDropdownValuesType,
	dropdownValuesKey,
	isPredefinedLookup,
	countryValue,
	isCountryDependentField
}: IBuildComparisonValuesDropdownConfigParams): {api: string} | undefined => {
	// Not a dropdown_values type - no API config needed
	if (!isDropdownValuesType || !dropdownValuesKey) {
		return undefined;
	}

	// Country-dependent field requires country selection first
	if (isCountryDependentField && !countryValue) {
		return undefined;
	}

	// Case 1: System lookup - use lookups API
	if (isPredefinedLookup) {
		const lookupValue = LOOKUPS_KEY_TO_API_MAP[
			dropdownValuesKey as keyof typeof LOOKUPS_KEY_TO_API_MAP
		] as LookupsValues;

		const baseUrl = buildLookupUrl({
			lookupType: 'job_seeker' as LookupsType,
			lookupValue,
			queryString: '',
			listOrder: 'job_seeker:asc'
		});

		// Add country filter for country-dependent fields
		const countryParam = isCountryDependentField && countryValue ? `&country=${countryValue}` : '';

		return {api: `${baseUrl}${countryParam}`};
	}

	// Case 2: Custom dropdown - use agencies/search API
	return {api: CUSTOM_DROPDOWN_API.GET_LIST(dropdownValuesKey)};
};
