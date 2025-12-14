import {IJobseekerField, IJobseekerFieldChild} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {
	COMPOSITE_TYPE,
	DATE_TYPE,
	HAS_VALUE_KEY,
	RELATION_OPTIONS_DEFAULT,
	RELATION_OPTIONS_EXTENDED,
	RELATION_OPTIONS_BASE
} from '@settings/_lib/constants/hiring-program.constants';
import {IKbOption} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

// ============================================
// Field Type Info Interface
// ============================================

export interface IFieldTypeInfo {
	fieldType?: string;
	isFloat?: boolean;
	dropdownValuesKey?: string;
	hasOrder?: boolean;
}

// ============================================
// Field Lookup Helpers (SRP: single purpose)
// ============================================

/**
 * Find a jobseeker field by its ID
 */
export const findFieldById = (fields: IJobseekerField[], id?: string): IJobseekerField | undefined =>
	fields.find((field) => field._id === id);

/**
 * Find a sub-field (child) by its key within a parent field
 */
export const findSubFieldByKey = (field: IJobseekerField | undefined, key: string): IJobseekerFieldChild | undefined =>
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
export const getSubFieldTypeInfo = (subField?: IJobseekerFieldChild): IFieldTypeInfo => ({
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
