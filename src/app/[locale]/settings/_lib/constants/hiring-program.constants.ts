import {IKbOption} from '@bloovo/web-core/ui';

// ============================================
// Constants
// ============================================

export const HIRING_PROGRAM_FORMULA_KEY = 'matching_formula';
export const HAS_VALUE_KEY = '$hasValue';
export const SALARY_SCALE_UNITS_KEY = 'extra_details.salary_scale_units';
export const COMPOSITE_TYPE = 'composite';
export const DATE_TYPE = 'date';

// ============================================
// Option Constants
// ============================================

export const INTERNAL_HIRING_OPTIONS = [
	{id: 'yes', value: 'yes', label: 'yes'},
	{id: 'no', value: 'no', label: 'no'},
	{id: 'both', value: 'both', label: 'both'}
];

export const RELATION_OPTIONS_DEFAULT: IKbOption[] = [{id: HAS_VALUE_KEY, value: HAS_VALUE_KEY, label: 'has_value'}];

export const RELATION_OPTIONS_BASE: IKbOption[] = [
	{id: '$eq', value: '$eq', label: '='},
	{id: HAS_VALUE_KEY, value: HAS_VALUE_KEY, label: 'has_value'}
];

export const RELATION_OPTIONS_EXTENDED: IKbOption[] = [
	{id: '$lt', value: '$lt', label: '<'},
	{id: '$gt', value: '$gt', label: '>'},
	{id: '$eq', value: '$eq', label: '='},
	{id: HAS_VALUE_KEY, value: HAS_VALUE_KEY, label: 'has_value'},
	{id: '$gte', value: '$gte', label: '>='},
	{id: '$lte', value: '$lte', label: '<='}
];

export const JOB_POST_DROPDOWN_OPTIONS = [
	'minimum_education',
	'years_of_experience_from',
	'years_of_experience_to',
	'salary_scale_units'
];

/**
 * Dropdown values keys that require country selection first.
 * These lookups are country-dependent and need a country filter.
 */
export const COUNTRY_DEPENDENT_DROPDOWN_KEYS = ['cities', 'universities'] as const;

// ============================================
// Default Values
// ============================================

export const DEFAULT_MATCHING_FORMULA = {
	field: '',
	sub_field: '',
	relation: '',
	value: [],
	is_internal_data_hub: false,
	is_relative: false,
	is_job_level_related: false,
	compare_from_job_post: false,
	salary_scale_level: '',
	comparison_order: '',
	job_level_mismatch_comparison_order: undefined,
	jobpost_dropdown: ''
};
