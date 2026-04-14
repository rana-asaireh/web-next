import {IBenefitItemSalaryScaleUnit} from '../models/benefits-and-deductions.interface';

export const formatSalaryScaleLevelsDataToFormData = (
	salaryScaleDataFromDetailsApi: IBenefitItemSalaryScaleUnit[]
): Record<string, string> => {
	const salaryScaleUnitsMap: Record<string, string> = {};
	salaryScaleDataFromDetailsApi.forEach(({level, _id}) => {
		// The API returns unit details along with the related level object.
		// For the form default values, we map the level ID as the input name
		// and the unit ID as its value.
		salaryScaleUnitsMap[level._id] = _id;
	});

	return salaryScaleUnitsMap;
};
