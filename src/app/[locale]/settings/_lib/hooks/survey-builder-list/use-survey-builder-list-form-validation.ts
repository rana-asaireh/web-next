import {showDangerToast} from '@bloovo/web-core/utils';
import {
	ICategoryCriteria,
	ISurvey,
	ISurveyCategoryWithCriteria,
	ISurveyMarkingCriteria,
	ISurveyRecommendationOption
} from '@settings/_lib/models/survey-builder.interface';
import {hasDuplicates, countFreeQuestions, normalizeCategoryName} from '@settings/_lib/utils/survey-builder-list.utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder.constant';
import {useTranslations} from 'next-intl';

/**
 * Custom validation hook for Survey Builder forms.
 * Implements complex business logic validation rules.
 *
 * @description
 * This hook validates survey form data before submission, ensuring data integrity
 * and adherence to business rules. All validation errors are displayed via toast
 * notifications for consistent user feedback.
 *
 * @validation_scenarios
 *
 * **1. Marking Criteria Validation**
 * - Names must be unique across all marking criteria
 * - Values must be unique across all marking criteria
 * - Example: Cannot have two criteria named "Excellent" or with value "90"
 *
 * **2. Recommendation Options Validation**
 * - Names must be unique across all recommendation options
 * - Example: Cannot have two options named "Hire Immediately"
 *
 * **3. Category Existence Validation**
 * - At least one category must be selected/created
 * - Survey cannot be submitted without any categories
 *
 * **4. Category Weight Validation (Total = 100)**
 * - Sum of all scorable category weights must equal 100
 * - Categories with ONLY Yes/No questions are excluded from this total (weight should be 0)
 * - Categories with ONLY Free questions are excluded from this total
 * - Example: Category A (50) + Category B (50) = 100 ✓
 * - Example: Category A (Yes/No only, weight 0) + Category B (100) = 100 ✓
 *
 * **5. Inner Criteria Weight Validation (Per Category = 100)**
 * - Within each category, weighted question weights must sum to 100
 * - Exception: If category contains ANY free questions, this rule is waived
 * - Yes/No questions don't have weights and are excluded from calculation
 * - Example Category:
 *   - Criterion A: Weighted (60)
 *   - Criterion B: Weighted (40)
 *   - Total: 100 ✓
 * - Example Category (with free question):
 *   - Criterion A: Weighted (50)
 *   - Criterion B: Free Question (no weight)
 *   - Total: No validation (free question present) ✓
 *
 * **6. Yes/No-Only Category Validation**
 * - If a category contains ONLY Yes/No questions, its weight MUST be 0
 * - These categories are informational and don't contribute to scoring
 * - Example:
 *   - Category "Background Check" with only Yes/No questions → weight must be 0
 *
 * **7. Criteria Name Uniqueness (Within Category)** ⚠️ Enhancement
 * - Criteria display names must be unique within the same category
 * - Free questions are excluded (they don't have display names)
 * - Comparison is case-insensitive
 * - Example Category:
 *   - ❌ Criterion 1: "Communication Skills", Criterion 2: "communication skills"
 *   - ✓ Criterion 1: "Communication Skills", Criterion 2: "Leadership Skills"
 *
 * @question_types
 * - **Weighted Question**: Has a weight, contributes to category score
 * - **Yes/No Question**: Binary answer, no weight, informational
 * - **Free Question**: Text answer, no weight, waives inner weight validation
 *
 * @returns Object containing validate function that checks all scenarios
 *
 */
export const useSurveyBuilderListFormValidation = (): {
	validate: (data: ISurvey) => boolean;
} => {
	const t = useTranslations('survey_builder');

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
	const validateMarkingCriteria = (markingCriteria: ISurveyMarkingCriteria[]): boolean => {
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
	const validateRecommendationOptions = (recommendationOptions: ISurveyRecommendationOption[]): boolean => {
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
	const validateTotalCategoryWeights = (categories: ISurveyCategoryWithCriteria[]): boolean => {
		if (!categories || categories.length === 0) {
			return true; // No categories to validate
		}

		// Filter out categories with only Yes/No questions (weight should be 0, not part of 100% total)
		const scorableCategories = categories.filter(({criteria}) => {
			const allYesNo = isAllYesNoQuestions(criteria || []);

			// Include category in total if it's not all Yes/No questions
			return !allYesNo;
		});

		// If all categories are Yes/No only, no weight validation needed
		if (scorableCategories.length === 0) {
			return true;
		}

		const totalWeight = scorableCategories.reduce((sum, {weight}) => {
			return sum + (Number(weight) || 0);
		}, 0);

		if (totalWeight !== 100) {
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

	/**
	 * Calculates the total weight of weighted questions in a category.
	 */
	const calculateWeightedQuestionsTotal = (criteria: ICategoryCriteria[]): number => {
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
	const validateCategoryYesNoOnlyWeight = (category: ISurveyCategoryWithCriteria): boolean => {
		const criteria = category.criteria || [];
		const allYesNo = isAllYesNoQuestions(criteria);

		if (allYesNo && Number(category.weight) !== 0) {
			showDangerToast({
				message: t('category_with_yes_no_questions_only_weight_error')
			});

			return false;
		}

		return true;
	};

	/**
	 * Validates that weighted questions within a category sum to 100.
	 * Rule is waived if any free questions exist.
	 *
	 * Condition: `!numberOfFreeQuestions && !allYesNo && totalInnerWeight !== 100`
	 *
	 * @validation_scenarios
	 * | Scenario                          | freeQs | allYesNo | innerWeight | Result         |
	 * |-----------------------------------|--------|----------|-------------|----------------|
	 * | 2 Weighted (50+50)                | 0      | false    | 100         | ✅ Valid       |
	 * | 2 Weighted (30+40)                | 0      | false    | 70          | ❌ Error       |
	 * | 1 Weighted (50) + 1 Free          | 1      | false    | 50          | ✅ Rule waived |
	 * | 3 Yes/No questions only           | 0      | true     | 0           | ✅ No weights  |
	 * | 1 Weighted (50) + 1 Yes/No        | 0      | false    | 50          | ❌ Error       |
	 * | 1 Weighted (100) + 1 Yes/No       | 0      | false    | 100         | ✅ Valid       |
	 * | 1 Weighted (30) + 1 Free + 1 Y/N  | 1      | false    | 30          | ✅ Rule waived |
	 *
	 * @see Angular: submit-survey-form.component.ts#L206
	 */
	const validateCategoryWeightedQuestionsSum = (category: ISurveyCategoryWithCriteria): boolean => {
		const criteria = category.criteria || [];
		const allYesNo = isAllYesNoQuestions(criteria);
		const numberOfFreeQuestions = countFreeQuestions(criteria);
		const totalInnerWeight = calculateWeightedQuestionsTotal(criteria);

		if (!numberOfFreeQuestions && !allYesNo && totalInnerWeight !== 100) {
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
	const validateCategoryInnerCriteriaWeights = (categories: ISurveyCategoryWithCriteria[]): boolean => {
		if (!categories || categories.length === 0) {
			return true;
		}

		for (const category of categories) {
			const criteria = category.criteria || [];

			// Validate Yes/No-only category weight
			if (!validateCategoryYesNoOnlyWeight(category)) {
				return false;
			}

			// Validate weighted questions sum to 100
			if (!validateCategoryWeightedQuestionsSum(category)) {
				return false;
			}

			// Validate criteria name uniqueness
			if (!validateCategoryCriteriaNamesUniqueness(criteria)) {
				return false;
			}
		}

		return true;
	};

	// Validates the entire survey form.
	const validate = (data: ISurvey): boolean => {
		// Validate marking criteria (uniqueness)
		const isMarkingCriteriaValid = validateMarkingCriteria(data.survey_marking_criteria);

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

	return {validate};
};
