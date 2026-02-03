import {FieldValues} from 'react-hook-form';
import {IBenefitItemSalaryScaleUnit, ISalaryScaleLevel} from '../models/benefits-and-deductions.interface';

export const formatSalaryScaleLevelsDataToFormData = (
	salaryScaleLevelsFormData: IBenefitItemSalaryScaleUnit[]
): Record<string, string> => {
	return salaryScaleLevelsFormData.reduce(
		(levelNameToLevelIdMapping, currentSalaryScaleLevelItem) => {
			const levelName = currentSalaryScaleLevelItem.level?.name;
			const levelId = currentSalaryScaleLevelItem._id;

			if (!levelName) {
				return levelNameToLevelIdMapping;
			}

			levelNameToLevelIdMapping[levelName] = levelId || '';

			return levelNameToLevelIdMapping;
		},
		{} as Record<string, string>
	);
};

export const getSalaryScaleLevelsIdsFromFormData = ({
	formData,
	salaryScaleLevels
}: {
	formData: FieldValues;
	salaryScaleLevels: ISalaryScaleLevel[];
}): string[] => {
	const orderedUnitIds: string[] = [];

	const salaryScaleLevelsSortedByOrder = [...salaryScaleLevels].sort(
		(firstLevel, secondLevel) => firstLevel.order - secondLevel.order
	);

	for (const currentSalaryScaleLevel of salaryScaleLevelsSortedByOrder) {
		const levelName = currentSalaryScaleLevel.name;

		const selectedUnitIdForLevel = formData[levelName];

		if (typeof selectedUnitIdForLevel !== 'string') {
			continue;
		}

		orderedUnitIds.push(selectedUnitIdForLevel);
	}

	return orderedUnitIds;
};
