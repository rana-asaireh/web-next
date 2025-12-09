import {useMemo} from 'react';
import {useTranslations} from 'next-intl';
import {
	IJobseekerField,
	IUseHiringProgramFormulaIsRelativeReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {getIsRelativeSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {
	findFieldById,
	findSubFieldByKey,
	isCompositeType,
	isDateType
} from '@settings/_lib/utils/hiring-programs/hiring-program.utils';
import {MatchingFormulaItemPath} from '@settings/_lib/models/hiring-program/hiring-program.type';

/**
 * Hook for managing is_relative switch visibility
 *
 * @description Handles the is_relative switch in the matching formula - only for DATE type fields
 *
 * ## Scenarios
 *
 * | Scenario | Visibility |
 * |----------|------------|
 * | No field selected | Hidden |
 * | Non-composite field with type !== 'date' | Hidden |
 * | Non-composite field with type === 'date' | Visible |
 * | Composite field, sub-field type !== 'date' | Hidden |
 * | Composite field, sub-field type === 'date' | Visible |
 *
 * @param namePrefix - Name prefix for the formula item
 * @param jobseekerFields - List of available jobseeker fields
 * @param fieldValue - Watched field value from parent
 * @param subFieldValue - Watched sub-field value from parent
 * @returns showIsRelative - Whether to render the switch
 * @returns isRelativeSchema - Schema for the switch input
 */
export const useHiringProgramFormulaIsRelative = ({
	namePrefix,
	jobseekerFields,
	fieldValue,
	subFieldValue
}: {
	namePrefix: MatchingFormulaItemPath;
	jobseekerFields: IJobseekerField[];
	fieldValue?: string;
	subFieldValue?: string;
}): IUseHiringProgramFormulaIsRelativeReturn => {
	const t = useTranslations('hiring_program');

	// Derive: field state and active field type
	const {showIsRelative} = useMemo(() => {
		const selectedField = findFieldById(jobseekerFields, fieldValue);
		if (!selectedField) return {showIsRelative: false};

		const isComposite = isCompositeType(selectedField);

		if (isComposite) {
			// For composite: check sub-field type
			const selectedSubField = findSubFieldByKey(selectedField, subFieldValue || '');

			return {showIsRelative: isDateType(selectedSubField?.type)};
		}

		// For non-composite: check main field type
		return {showIsRelative: isDateType(selectedField.type)};
	}, [jobseekerFields, fieldValue, subFieldValue]);

	// Build switch schema
	const isRelativeSchema = getIsRelativeSchema({t, namePrefix});

	return {
		showIsRelative,
		isRelativeSchema
	};
};
