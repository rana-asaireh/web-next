import {IBenefitItemSalaryScaleUnit} from '../models/benefits-and-deductions.interface';

export const formatSalaryScaleLevelsDataToFormData = (
	salaryScaleDataFromDetailsApi: IBenefitItemSalaryScaleUnit[]
): Record<string, string> => {
	const salaryScaleUnitsMap: Record<string, string> = {};
	salaryScaleDataFromDetailsApi.forEach(({level, _id}) => {
		if (!level._id || !_id) return;

		salaryScaleUnitsMap[level._id] = _id;
	});

	return salaryScaleUnitsMap;
};
