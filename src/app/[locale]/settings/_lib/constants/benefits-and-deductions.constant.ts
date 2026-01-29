import {BenefitsAndDeductionsListAmountCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-amount-card';
import {BenefitsAndDeductionsListCombinedCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-combined-card';
import {BenefitsAndDeductionsListFreeTextCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-free-text-card';
import {BenefitsAndDeductionsListPercentageCard} from '@settings/_lib/components/offer-settings/benefits-and-deductions/benefits-and-deductions-list-percentage-card';

export const BENEFIT_TYPES = {
	FREE_TEXT: 'free_text',
	AMOUNT: 'amount',
	COMBINED: 'combined',
	PERCENTAGE: 'percentage'
} as const;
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
