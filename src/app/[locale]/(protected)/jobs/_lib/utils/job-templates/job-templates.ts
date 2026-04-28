import {
	IJobTemplateFormValues,
	IJobTemplates,
	ILevelAdmins
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {IOrgLevel} from '@settings/_lib/models/org-structure/org-structure.interface';

// formats to {[levelId]: unitId}
// this format is required by the form to set the selected values in the dependent dropdowns component
export const mapSelectedUnitToLevels = (
	selectedUnits: string[] = [],
	levels: IOrgLevel[] = []
): Record<string, string> => {
	const selectedUnitPerLevel = {} as Record<string, string>;
	selectedUnits.forEach((unit, index) => {
		const levelId = levels[index]?._id;
		if (levelId) {
			selectedUnitPerLevel[levelId] = unit;
		}
	});

	return selectedUnitPerLevel;
};

// formats to {[levelId]: [adminIds]}
// this format is required by the form to set the selected values in the dependent dropdowns component
export const groupAdminIdsByLevel = (
	roleData: ILevelAdmins[] = [],
	selectedUnitPerLevelMap: Record<string, string> = {}
): Record<string, string[]> => {
	const levels = Object.keys(selectedUnitPerLevelMap);
	const adminsByLevel: Record<string, string[]> = {};
	levels.forEach((levelId) => {
		const unitId = selectedUnitPerLevelMap[levelId];
		const roleForLevel = roleData.find(({unit_id}) => unit_id === unitId);
		if (roleForLevel) {
			adminsByLevel[levelId] = roleForLevel?.admins?.map(({_id}) => _id) || [];
		} else {
			adminsByLevel[levelId] = [];
		}
	});

	return adminsByLevel;
};

// formats salary scale units to {[levelId]: unitId}
// this format is required by the form to set the selected values in the dependent dropdowns component
export const mapSalaryScaleSelectedUnitIdsByLevel = (
	salaryScaleUnits: {_id: string; level: {_id: string}}[] = []
): Record<string, string> => {
	const levelToUnitMap: Record<string, string> = {};
	salaryScaleUnits.forEach((unit) => {
		const levelId = unit.level._id;
		levelToUnitMap[levelId] = unit._id;
	});

	return levelToUnitMap;
};

export const formatJobTemplateData = ({
	jobTemplateData,
	levels = []
}: {
	jobTemplateData?: IJobTemplates;
	levels?: IOrgLevel[];
}): IJobTemplateFormValues => {
	const orgStructureUnits = mapSelectedUnitToLevels(jobTemplateData?.org_structure_units, levels);

	return jobTemplateData
		? ({
				_id: jobTemplateData?._id || '',
				org_structure_units: orgStructureUnits,
				job_code: jobTemplateData?.job_code || '',
				title: jobTemplateData?.title || '',
				org_structure: jobTemplateData?.org_structure || '',
				hiring_managers: groupAdminIdsByLevel(jobTemplateData?.hiring_managers, orgStructureUnits),
				approvers: groupAdminIdsByLevel(jobTemplateData?.approvers, orgStructureUnits),
				business_partners: groupAdminIdsByLevel(jobTemplateData?.business_partners, orgStructureUnits),
				recruiters: (jobTemplateData?.recruiters || []).map(({_id}) => _id),
				salary_scale_units: mapSalaryScaleSelectedUnitIdsByLevel(jobTemplateData?.salary_scale_units),
				sector: jobTemplateData?.sector?._id,
				functional_area: jobTemplateData?.functional_area?._id,
				minimum_education: jobTemplateData?.minimum_education?._id,
				skills: jobTemplateData?.skills?.map(({_id}) => _id) || [],
				years_of_experience_from: jobTemplateData?.years_of_experience_from ?? null,
				years_of_experience_to: jobTemplateData?.years_of_experience_to ?? null,
				translations: jobTemplateData?.translations || {},
				languages:
					jobTemplateData?.languages?.map(({_id, level}) => ({
						language: _id,
						level
					})) || []
			} as IJobTemplateFormValues)
		: ({} as IJobTemplateFormValues);
};

// formats to [{unit_id, admins[]}]
// this format is required by the API to create/update job templates
export const mapAdminsByLevel = (
	adminsByLevel?: Record<string, string[]>,
	orgUnits?: Record<string, string>
): {unit_id?: string; admins: string[]}[] =>
	Object.keys(adminsByLevel || {}).map((levelId) => ({
		unit_id: orgUnits?.[levelId],
		admins: adminsByLevel?.[levelId] || []
	}));

export const convertSelectedUnitsObjectToArrayAndExtractNonEmptyValues = (obj?: Record<string, string>): string[] =>
	Object.values(obj || {}).filter(Boolean);
