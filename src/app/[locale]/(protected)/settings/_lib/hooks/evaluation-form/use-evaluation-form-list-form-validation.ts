import {showDangerToast} from '@bloovo/web-core/utils';
import {
	ICategoryCriteria,
	IEvaluationForm,
	IEvaluationFormCategoryWithCriteria,
	IEvaluationFormMarkingCriteria,
	IEvaluationFormRecommendationOption
} from '@settings/_lib/models/evaluation-form.interface';
import {hasDuplicates, countFreeQuestions, normalizeCategoryName} from '@settings/_lib/utils/evaluation-form.utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/evaluation-form.constant';
import {useTranslations} from 'next-intl';

/**
 * Custom validation hook for Evaluation Form forms.
 *
 * @description
 * Validates evaluation form data before submission, ensuring data integrity
 * and adherence to business rules. Errors are displayed via toast notifications.
 *
 * @validation_rules
 *
 * **1. Marking Criteria**
 * - Names must be unique (no duplicates)
 * - Values must be unique (no duplicates)
 *
 * **2. Recommendation Options**
 * - Names must be unique (no duplicates)
 *
 * **3. Category Existence**
 * - At least one category must be selected
 *
 * **4. Total Category Weights**
 * - Sum of ALL category weights must equal exactly 100
 * - All categories are included in the sum (including all-FREE categories)
 * - All-YES_NO categories must have weight 0, but still count toward total
 *
 * **5. Inner Criteria Weights (Per Category)**
 * - Weighted question weights must sum to 100 within each category
 * - EXCEPTION: If category has AT LEAST ONE free question, this rule is waived
 * - Yes/No questions have no weight and don't affect the sum
 *
 * **6. Yes/No-Only Category**
 * - If ALL questions in a category are Yes/No type, category weight MUST be 0
 * - This rule only applies when 100% of questions are Yes/No
 *
 * **7. Criteria Name Uniqueness (Enhancement)**
 * - Criteria names must be unique within the same category
 * - Free questions excluded (no display names)
 * - Case-insensitive comparison
 *
 * @question_types
 * - **Weighted**: Has weight, contributes to inner sum, must total 100
 * - **Yes/No**: No weight, if ALL in category → category weight must be 0
 * - **Free**: No weight, if ANY in category → inner sum rule is waived
 *
 * @key_points
 * - Total weights = 100 is ALWAYS required (no exceptions)
 * - ONE free question relaxes inner weight validation
 * - ALL questions must be Yes/No for zero-weight rule
 *
 * @returns Object containing validate function
 */
export const useEvaluationFormListFormValidation = (): {
	validate: (data: IEvaluationForm) => boolean;
	validateCategoryInnerCriteriaWeights: (
		categories: IEvaluationFormCategoryWithCriteria[],
		showToastMessage?: boolean
	) => boolean;
} => {
	const t = useTranslations('evaluation_form');

	// Generic helper to validate uniqueness of extracted field values from an array.
	const validateUniqueFields = <T>(
		items: T[],
		validationConfigs: Array<{
			extractor: (item: T) => string | undefined;
			errorKey: string;
		}>
	): boolean => {
		let isValid = true;
		validationConfigs.forEach(({extractor, errorKey}) => {
			const values = items?.map(extractor);
			if (hasDuplicates(values)) {
				showDangerToast({message: t(errorKey)});
				isValid = false;
			}
		});

		return isValid;
	};

	// Validates marking criteria names and values are unique.
	const validateMarkingCriteria = (markingCriteria: IEvaluationFormMarkingCriteria[]): boolean => {
		return validateUniqueFields(markingCriteria, [
			{
				extractor: ({name}) => name,
				errorKey: 'marking_criteria_names_must_be_unique'
			},
			{
				extractor: ({value}) => value?.toString(),
				errorKey: 'marking_criteria_values_must_be_unique'
			}
		]);
	};

	// Validates recommendation options names are unique.
	const validateRecommendationOptions = (recommendationOptions: IEvaluationFormRecommendationOption[]): boolean => {
		return validateUniqueFields(recommendationOptions, [
			{
				extractor: ({name}) => name,
				errorKey: 'recommendation_option_names_must_be_unique'
			}
		]);
	};

	// ========== CATEGORY WEIGHTS VALIDATION ==========

	/**
	 * Validates that the total weight of all categories equals 100.
	 *
	 * Note: Categories with ONLY Yes/No questions should have weight 0 and are excluded
	 * from the total weight calculation (they don't contribute to scoring).
	 */
	const validateTotalCategoryWeights = (categories: IEvaluationFormCategoryWithCriteria[]): boolean => {
		if (!categories || categories.length === 0) {
			return true; // No categories to validate
		}

		// Filter out categories with only Yes/No questions (weight should be 0, not part of 100% total)
		const categoriesThatNeedTotalWeightValidation = categories.filter(({criteria}) => {
			// Only categories with at least one weighted or free question are considered scorable
			// categories with only Yes/No questions are excluded from total weight calculation
			// since they should have total weight 0 if all questions are Yes/No
			return isHaveInnerWeightedQuestionsOrFreeQuestions(criteria || []);
		});

		// If all categories are Yes/No only, no weight validation needed
		if (categoriesThatNeedTotalWeightValidation.length === 0) {
			return true;
		}

		const allCategoriesWeightTotalWeight = categoriesThatNeedTotalWeightValidation.reduce(
			(allCategoriesWeightTotalWeight, {weight: categoryTotalWeight}) => {
				return allCategoriesWeightTotalWeight + (Number(categoryTotalWeight) || 0);
			},
			0
		);

		if (allCategoriesWeightTotalWeight !== 100) {
			showDangerToast({
				message: t('total_category_weight_should_equal_100')
			});

			return false;
		}

		return true;
	};

	/**
	 * Checks if all criteria in a category are Yes/No questions.
	 */
	const isAllYesNoQuestions = (criteria: ICategoryCriteria[]): boolean => {
		if (!criteria || criteria.length === 0) return false;

		return criteria.every(({type}) => type === CRITERIA_TYPES.YES_OR_NO_QUESTION);
	};

	const isHaveInnerWeightedQuestionsOrFreeQuestions = (criteria: ICategoryCriteria[]): boolean => {
		if (!criteria || criteria.length === 0) return false;

		return criteria.some(
			({type}) => type === CRITERIA_TYPES.WEIGHTED_QUESTION || type === CRITERIA_TYPES.FREE_QUESTION
		);
	};

	/**
	 * Calculates the total weight of weighted questions in a category.
	 */
	const calculateInnerTotalCategoryWeightedQuestions = (criteria: ICategoryCriteria[]): number => {
		if (!criteria) return 0;

		return criteria.reduce((sum, {type, weight}) => {
			if (type === CRITERIA_TYPES.WEIGHTED_QUESTION) {
				return sum + (Number(weight) || 0);
			}

			return sum;
		}, 0);
	};

	/**
	 * Validates that criteria display names are unique within a category.
	 * Free questions are excluded as they don't have display names.
	 */
	const validateCategoryCriteriaNamesUniqueness = (criteria: ICategoryCriteria[]): boolean => {
		return validateUniqueFields(criteria, [
			{
				extractor: ({type, display_name}) => {
					// Skip free questions and empty names
					if (type === CRITERIA_TYPES.FREE_QUESTION || !display_name?.trim()) {
						return undefined;
					}

					// Return normalized name for comparison
					return normalizeCategoryName(display_name);
				},
				errorKey: 'criteria_names_must_be_unique_within_category'
			}
		]);
	};

	/**
	 * Validates that categories with only Yes/No questions have weight = 0.
	 */
	const validateCategoryYesNoOnlyWeight = (
		category: IEvaluationFormCategoryWithCriteria,
		showToastMessage: boolean = true
	): boolean => {
		const criteria = category.criteria || [];
		const allYesNo = isAllYesNoQuestions(criteria);

		if (allYesNo && Number(category.weight) !== 0) {
			if (showToastMessage)
				showDangerToast({
					message: t('category_with_yes_no_questions_only_weight_error')
				});

			return false;
		}

		return true;
	};

	const validateCategoryTotalWeightedFromInnerWeightedQuestionsSum = (
		category: IEvaluationFormCategoryWithCriteria,
		showToastMessage: boolean = true
	): boolean => {
		const criteria = category.criteria || [];
		const numberOfFreeQuestions = countFreeQuestions(criteria);
		const allYesNo = isAllYesNoQuestions(criteria);
		const totalInnerWeight = calculateInnerTotalCategoryWeightedQuestions(criteria);

		// If free questions exist, no inner weight sum validation needed
		// If all questions are Yes/No, no inner weight sum validation needed
		// Only validate when there are weighted questions or mixed weighted questions and yes/no questions and no free questions
		if (numberOfFreeQuestions == 0 && !allYesNo && totalInnerWeight !== 100) {
			if (showToastMessage)
				showDangerToast({
					message: t('inner_weights_should_equal_100')
				});

			return false;
		}

		return true;
	};

	/**
	 * Orchestrates all inner criteria validations for all categories.
	 * Calls individual validators following SRP.
	 */
	const validateCategoryInnerCriteriaWeights = (
		categories: IEvaluationFormCategoryWithCriteria[],
		showToastMessage: boolean = true
	): boolean => {
		if (!categories || categories.length === 0) {
			return true;
		}

		for (const category of categories) {
			const criteria = category.criteria || [];

			// If category has only Yes/No questions
			// the category total weight must be 0
			if (!validateCategoryYesNoOnlyWeight(category, showToastMessage)) {
				return false;
			}

			// If category has weighted questions,
			// their weights must sum to 100
			// If free questions exist in the category
			// inner weight sum validation is waived ( no validation )
			if (!validateCategoryTotalWeightedFromInnerWeightedQuestionsSum(category, showToastMessage)) {
				return false;
			}

			// Validate criteria name uniqueness
			// Per each category
			if (!validateCategoryCriteriaNamesUniqueness(criteria)) {
				return false;
			}
		}

		return true;
	};

	// Validates the entire evaluation form.
	const validate = (data: IEvaluationForm): boolean => {
		// Validate marking criteria (uniqueness)
		const isMarkingCriteriaValid = validateMarkingCriteria(data.evaluation_marking_criteria);

		// Validate recommendation options (uniqueness)
		const isRecommendationOptionsValid = validateRecommendationOptions(data.recommendation_options);

		// Validate total category weights equal 100
		const isTotalCategoryWeightsValid = validateTotalCategoryWeights(data.categories);

		// Validate inner criteria weights per category
		const isInnerCriteriaWeightsValid = validateCategoryInnerCriteriaWeights(data.categories);

		return (
			isMarkingCriteriaValid &&
			isRecommendationOptionsValid &&
			isTotalCategoryWeightsValid &&
			isInnerCriteriaWeightsValid
		);
	};

	return {validate, validateCategoryInnerCriteriaWeights};
};
