import {showDangerToast} from '@bloovo/web-core/utils';
import {
	ICategoryCriteria,
	ISurvey,
	ISurveyCategoryWithCriteria,
	ISurveyMarkingCriteria,
	ISurveyRecommendationOption,
	IUseSurveyBuilderListFormValidationParams
} from '@settings/_lib/models/survey-builder-list.interface';
import {
	hasDuplicates,
	countFreeQuestions
} from '@settings/_lib/utils/survey-builder-list.utils';
import {CRITERIA_TYPES} from '@settings/_lib/constants/survey-builder-list.constant';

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
export const useSurveyBuilderListFormValidation = ({
	t
}: IUseSurveyBuilderListFormValidationParams): {
	validate: (data: ISurvey) => boolean;
} => {
	// ========== MARKING CRITERIA VALIDATION ==========

	const validateMarkingCriteria = (
		markingCriteria: ISurveyMarkingCriteria[]
	): boolean => {
		let isValid = true;

		const names = markingCriteria?.map((m) => m.name);
		if (hasDuplicates(names)) {
			showDangerToast({
				message: t('marking_criteria_names_must_be_unique')
			});
			isValid = false;
		}

		const values = markingCriteria?.map((m) => m.value?.toString());
		if (hasDuplicates(values)) {
			showDangerToast({
				message: t('marking_criteria_values_must_be_unique')
			});
			isValid = false;
		}

		return isValid;
	};

	// ========== RECOMMENDATION OPTIONS VALIDATION ==========

	const validateRecommendationOptions = (
		recommendationOptions: ISurveyRecommendationOption[]
	): boolean => {
		const names = recommendationOptions?.map((r) => r.name);
		if (hasDuplicates(names)) {
			showDangerToast({
				message: t('recommendation_option_names_must_be_unique')
			});

			return false;
		}

		return true;
	};

	// ========== CATEGORY WEIGHTS VALIDATION ==========

	/**
	 * Validates that the total weight of all categories equals 100.
	 * Ported from Angular: generateSurveyPayload() check
	 *
	 * Note: Categories with ONLY Yes/No questions should have weight 0 and are excluded
	 * from the total weight calculation (they don't contribute to scoring).
	 */
	const validateTotalCategoryWeights = (
		categories: ISurveyCategoryWithCriteria[]
	): boolean => {
		if (!categories || categories.length === 0) {
			return true; // No categories to validate
		}

		// Filter out categories with only Yes/No questions (weight should be 0, not part of 100% total)
		const scorableCategories = categories.filter((category) => {
			const allYesNo = isAllYesNoQuestions(category.criteria || []);

			// Include category in total if it's not all Yes/No questions
			return !allYesNo;
		});

		// If all categories are Yes/No only, no weight validation needed
		if (scorableCategories.length === 0) {
			return true;
		}

		const totalWeight = scorableCategories.reduce((sum, category) => {
			return sum + (Number(category.weight) || 0);
		}, 0);

		if (totalWeight !== 100) {
			showDangerToast({
				message: t('total_category_weight_should_equal_100')
			});

			return false;
		}

		return true;
	};

	// ========== INNER CRITERIA WEIGHTS VALIDATION ==========

	/**
	 * Checks if all criteria in a category are Yes/No questions.
	 */
	const isAllYesNoQuestions = (criteria: ICategoryCriteria[]): boolean => {
		if (!criteria || criteria.length === 0) return false;

		return criteria.every(
			(criterion) => criterion.type === CRITERIA_TYPES.YES_OR_NO_QUESTION
		);
	};

	/**
	 * Calculates the total weight of weighted questions in a category.
	 */
	const calculateWeightedQuestionsTotal = (
		criteria: ICategoryCriteria[]
	): number => {
		if (!criteria) return 0;

		return criteria.reduce((sum, criterion) => {
			if (criterion.type === CRITERIA_TYPES.WEIGHTED_QUESTION) {
				return sum + (Number(criterion.weight) || 0);
			}

			return sum;
		}, 0);
	};

	// ========== CATEGORY-LEVEL VALIDATORS (SRP) ==========

	/**
	 * Validates that criteria display names are unique within a category.
	 * Free questions are excluded as they don't have display names.
	 */
	const validateCategoryCriteriaNamesUniqueness = (
		criteria: ICategoryCriteria[]
	): boolean => {
		const criteriaNames = criteria
			.filter(
				(criterion) =>
					criterion.type !== CRITERIA_TYPES.FREE_QUESTION &&
					criterion.display_name?.trim()
			)
			.map((criterion) => criterion.display_name.trim().toLowerCase());

		if (hasDuplicates(criteriaNames)) {
			showDangerToast({
				message: t('criteria_names_must_be_unique_within_category')
			});

			return false;
		}

		return true;
	};

	/**
	 * Validates that categories with only Yes/No questions have weight = 0.
	 */
	const validateCategoryYesNoOnlyWeight = (
		category: ISurveyCategoryWithCriteria
	): boolean => {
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
	 */
	const validateCategoryWeightedQuestionsSum = (
		category: ISurveyCategoryWithCriteria
	): boolean => {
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
	const validateCategoryInnerCriteriaWeights = (
		categories: ISurveyCategoryWithCriteria[]
	): boolean => {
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

	// ========== AT LEAST ONE CATEGORY VALIDATION ==========

	/**
	 * Validates that at least one category is selected.
	 */
	const validateAtLeastOneCategory = (
		categories: ISurveyCategoryWithCriteria[]
	): boolean => {
		if (!categories || categories.length === 0) {
			showDangerToast({
				message: t('at_least_one_category_required')
			});

			return false;
		}

		return true;
	};

	// ========== MAIN VALIDATE ==========

	const validate = (data: ISurvey): boolean => {
		// Validate marking criteria (uniqueness)
		const isMarkingCriteriaValid = validateMarkingCriteria(
			data.survey_marking_criteria
		);

		// Validate recommendation options (uniqueness)
		const isRecommendationOptionsValid = validateRecommendationOptions(
			data.recommendation_options
		);

		// Validate at least one category is selected
		const hasAtLeastOneCategory = validateAtLeastOneCategory(
			data.categories
		);

		// Validate total category weights equal 100
		const isTotalCategoryWeightsValid = validateTotalCategoryWeights(
			data.categories
		);

		// Validate inner criteria weights per category
		const isInnerCriteriaWeightsValid =
			validateCategoryInnerCriteriaWeights(data.categories);

		return (
			isMarkingCriteriaValid &&
			isRecommendationOptionsValid &&
			hasAtLeastOneCategory &&
			isTotalCategoryWeightsValid &&
			isInnerCriteriaWeightsValid
		);
	};

	return {validate};
};
