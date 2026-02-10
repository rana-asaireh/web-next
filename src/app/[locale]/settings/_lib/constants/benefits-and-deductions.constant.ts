import {BenefitsAndDeductionsListAmountCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-amount-card';
import {BenefitsAndDeductionsListCombinedCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-combined-card';
import {BenefitsAndDeductionsListFreeTextCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-free-text-card';
import {BenefitsAndDeductionsListPercentageCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-percentage-card';
import {BenefitsAndDeductionsFormFreeText} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form-free-text';
import {BenefitsAndDeductionsFormAmount} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form-amount';
import {BenefitsAndDeductionsFormPercentage} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form-percentage';
import {BenefitsAndDeductionsFormCombined} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-form-combined';
import {BenefitCategory} from '@settings/_lib/models/benefits-and-deductions.interface';

export const BENEFIT_TYPES = {
	FREE_TEXT: 'free_text',
	AMOUNT: 'amount',
	COMBINED: 'combined',
	PERCENTAGE: 'percentage'
} as const;

// Numeric type values for API payload
export const BENEFIT_TYPE_VALUES = {
	PERCENTAGE: 1,
	AMOUNT: 2,
	FREE_TEXT: 3,
	COMBINED: 4
} as const;

// Formula validation constants
export const SALARY_TO_BE_OFFERED_VARIABLE = '${salary_to_be_offered}';
export const FORMULA_VARIABLE_REGEX = /\$\{[a-zأ-ي0-9_]+\}/gi;
export const BENEFIT_TYPE_TABS = [
	BENEFIT_TYPES.FREE_TEXT,
	BENEFIT_TYPES.AMOUNT,
	BENEFIT_TYPES.COMBINED,
	BENEFIT_TYPES.PERCENTAGE
] as const;
export const DEFAULT_BENEFIT_TAB = BENEFIT_TYPES.FREE_TEXT;

export const BENEFIT_TYPE_CARDS = {
	[BENEFIT_TYPES.FREE_TEXT]: BenefitsAndDeductionsListFreeTextCard,
	[BENEFIT_TYPES.AMOUNT]: BenefitsAndDeductionsListAmountCard,
	[BENEFIT_TYPES.COMBINED]: BenefitsAndDeductionsListCombinedCard,
	[BENEFIT_TYPES.PERCENTAGE]: BenefitsAndDeductionsListPercentageCard
};

export const BENEFIT_TYPE_FORM_COMPONENTS = {
	[BENEFIT_TYPES.FREE_TEXT]: BenefitsAndDeductionsFormFreeText,
	[BENEFIT_TYPES.AMOUNT]: BenefitsAndDeductionsFormAmount,
	[BENEFIT_TYPES.PERCENTAGE]: BenefitsAndDeductionsFormPercentage,
	[BENEFIT_TYPES.COMBINED]: BenefitsAndDeductionsFormCombined
};

export const BENEFIT_DEFAULTS: Record<BenefitCategory, object> = {
	amount: {
		translations: {AR: '', EN: ''},
		details: {amount: ''},
		type: BENEFIT_TYPE_VALUES.AMOUNT
	},
	combined: {
		translations: {AR: '', EN: ''},
		details: {formula: ''},
		type: BENEFIT_TYPE_VALUES.COMBINED
	},
	free_text: {
		translations: {AR: '', EN: ''},
		type: BENEFIT_TYPE_VALUES.FREE_TEXT
	},
	percentage: {
		translations: {AR: '', EN: ''},
		details: {percentage: ''},
		sub_benefits: [],
		type: BENEFIT_TYPE_VALUES.PERCENTAGE
	}
};
