import {
	IBenefitFormSubBenefit,
	IBenefitsFormCategorized,
	IBenefitVariable
} from '@settings/_lib/models/benefits-and-deductions.interface';
import {ITranslations, IConditionalValidationResult} from '@bloovo/web-core/ui';
import {
	FORMULA_VARIABLE_REGEX,
	SALARY_TO_BE_OFFERED_VARIABLE,
	BENEFIT_TYPE_TABS,
	BENEFIT_TYPES
} from '@settings/_lib/constants/benefits-and-deductions.constant';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {convertToVariablePlaceholder, getFieldTranslation} from '@bloovo/web-core/utils';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Collects all benefit variables from the form for display in Combined benefits table
 * @param benefits - The categorized benefits from the form
 * @param locale - Optional current locale to get localized display name
 */
export const collectBenefitVariablesForDisplay = (
	benefits: IBenefitsFormCategorized,
	locale?: string
): IBenefitVariable[] => {
	const variables: IBenefitVariable[] = [];

	const addVariable = (translations?: ITranslations): void => {
		const name = translations?.EN?.name || translations?.AR?.name || '';
		if (!name) return;

		variables.push({
			name: locale ? getFieldTranslation({field: {translations}, locale}) : name,
			variable: convertToVariablePlaceholder({value: name})
		});
	};

	// Amount benefits
	benefits?.amount?.forEach((benefit) => {
		if (benefit.details?.amount) addVariable(benefit.translations);
	});

	// Percentage benefits + sub-benefits
	benefits?.percentage?.forEach((benefit) => {
		if (benefit.details?.percentage) {
			addVariable(benefit.translations);
			benefit.sub_benefits?.forEach((subBenefit: IBenefitFormSubBenefit) => {
				if (subBenefit.percentage) addVariable(subBenefit.translations);
			});
		}
	});

	// Combined benefits
	benefits?.combined?.forEach((benefit) => {
		if (benefit.details?.formula) addVariable(benefit.translations);
	});

	return variables;
};

/**
 * Gets all allowed variable placeholders for formula validation
 */
const getAllowedFormulaVariables = (benefits: IBenefitsFormCategorized): string[] => {
	const benefitVariables = collectBenefitVariablesForDisplay(benefits);
	const variablePlaceholders = benefitVariables.map((benefitVariable) => benefitVariable.variable);

	return [SALARY_TO_BE_OFFERED_VARIABLE, ...variablePlaceholders];
};

/**
 * Validates a Combined benefit formula
 * - Cannot reference itself
 * - All variables must exist
 * - Numbers cannot be directly adjacent to variables (e.g., 1${var} or ${var}0)
 */
export const validateBenefitFormula = ({
	formula,
	currentBenefitName,
	benefits,
	t
}: {
	formula: string;
	currentBenefitName: string;
	benefits: IBenefitsFormCategorized;
	t: ITranslateFunction;
}): IConditionalValidationResult => {
	if (!formula) return {isValid: true};

	const currentVariable = convertToVariablePlaceholder({value: currentBenefitName});
	const allowedVariables = getAllowedFormulaVariables(benefits);

	// Cannot use own variable in formula
	if (formula.includes(currentVariable)) {
		return {isValid: false, message: t('own_variable_error')};
	}

	// All referenced variables must exist
	const usedVariables = formula.match(FORMULA_VARIABLE_REGEX) || [];
	for (const usedVariable of usedVariables) {
		const isVariableAllowed = allowedVariables.some(
			(allowedVariable) => allowedVariable.toLowerCase() === usedVariable.toLowerCase()
		);
		if (!isVariableAllowed) {
			return {isValid: false, message: t('variable_not_found_error', {variableName: usedVariable})};
		}
	}

	// Invalid number placement check (e.g., 1${var} or ${var}0)
	if (/[0-9]+\$/.test(formula) || /}[0-9]+/.test(formula)) {
		return {isValid: false, message: t('invalid_formula_error')};
	}

	return {isValid: true};
};

/**
 * Checks if any benefits have duplicate names (each benefit must have unique name)
 */
export const hasDuplicateBenefitNames = (benefits: IBenefitsFormCategorized): boolean => {
	const seenNames = new Set<string>();

	const isDuplicate = (translations?: ITranslations): boolean => {
		const benefitName = translations?.EN?.name || translations?.AR?.name || '';
		if (!benefitName) return false;

		const normalizedName = benefitName.trim().toLowerCase();
		if (seenNames.has(normalizedName)) return true;
		seenNames.add(normalizedName);

		return false;
	};

	const hasDuplicateAmount = (benefits?.amount || []).some((b) => b.details?.amount && isDuplicate(b.translations));
	if (hasDuplicateAmount) return true;

	const hasDuplicatePercentage = (benefits?.percentage || []).some((b) => {
		if (!b.details?.percentage) return false;
		if (isDuplicate(b.translations)) return true;

		return b.sub_benefits?.some((sb) => sb.percentage && isDuplicate(sb.translations));
	});
	if (hasDuplicatePercentage) return true;

	const hasDuplicateCombined = (benefits?.combined || []).some(
		(b) => b.details?.formula && isDuplicate(b.translations)
	);

	return hasDuplicateCombined;
};

/**
 * Filter the tabs based on user permissions
 */
export const getVisibleBenefitTabs = (user?: IUserFullData): string[] => {
	const hasCombinedPermission = BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canViewCombinedBenefit({user}).isVisible;

	return BENEFIT_TYPE_TABS.filter((tabKey) => {
		if (tabKey === BENEFIT_TYPES.COMBINED && !hasCombinedPermission) {
			return false;
		}

		return true;
	});
};
