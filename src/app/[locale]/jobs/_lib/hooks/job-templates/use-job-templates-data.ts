import {IKbTab} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {
	IJobTemplateFormValues,
	IJobTemplates,
	ILevelAdmins,
	IUseJobTemplatesDataReturn
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {OFFER_API_LINKS, ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {IDependentDropdownsItem} from '@settings/_lib/models/dynamic-levels-form/dependent-dropdowns-levels';
import {IOrgLevel} from '@settings/_lib/models/org-structure/org-structure.interface';

export const useJobTemplatesData = ({
	templateId = ''
}: {
	templateId?: string;
} = {}): IUseJobTemplatesDataReturn => {
	const {languages, defaultLanguage, isLoading: isLanguagesLoading} = useLanguages();
	const {data: salaryScaleLevelsData, isLoading: isSalaryScaleLevelsLoading} = useKbFetch<IDependentDropdownsItem[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});
	const {data: jobTemplateData, isLoading: isJobTemplateDataLoading} = useKbFetch<IJobTemplates>({
		url: JOB_TEMPLATES_APIS.GET_BY_ID(templateId),
		shouldHitApi: !!templateId
	});
	const {data: jobCodeSuggestion, isLoading: isJobCodeSuggestionLoading} = useKbFetch<{job_code: number}>({
		url: JOB_TEMPLATES_APIS.JOB_CODE_SUGGESTIONS,
		shouldHitApi: !templateId
	});
	const {data: selectedOrgStructures, isLoading: isSelectedOrgStructuresLoading} = useKbFetch<{levels: IOrgLevel[]}>({
		url: ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(jobTemplateData?.org_structure),
		shouldHitApi: !!jobTemplateData?.org_structure
	});

	// formats to {[levelId]: unitId}
	const mapSelectedUnitToLevels = (
		selectedUnits: string[] = [],
		levels: IOrgLevel[] = []
	): Record<string, string> => {
		const selectedUnitPerLevel = {} as Record<string, string>;
		selectedUnits.forEach((unit, index) => {
			selectedUnitPerLevel[levels[index]?._id] = unit;
		});

		return selectedUnitPerLevel;
	};

	// formats to {[levelId]: [adminIds]}
	const groupAdminIdsByLevel = (
		roleData: ILevelAdmins[] = [],
		selectedUnitPerLevelMap: Record<string, string>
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
	const mapSalaryScaleSelectedUnitIdsByLevel = (
		salaryScaleUnits: {_id: string; level: {_id: string}}[] = []
	): Record<string, string> => {
		const levelToUnitMap: Record<string, string> = {};
		salaryScaleUnits.forEach((unit) => {
			const levelId = unit.level._id;
			const unitId = unit._id;

			levelToUnitMap[levelId] = unitId;
		});

		return levelToUnitMap;
	};

	const orgStructureUnits = mapSelectedUnitToLevels(
		jobTemplateData?.org_structure_units,
		selectedOrgStructures?.levels
	);

	const formattedJobTemplateData = jobTemplateData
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
				years_of_experience_from: jobTemplateData?.years_of_experience_from || null,
				years_of_experience_to: jobTemplateData?.years_of_experience_to || null,
				translations: jobTemplateData?.translations || {},
				languages:
					jobTemplateData?.languages?.map(({_id, level}) => ({
						language: _id,
						level
					})) || []
			} as IJobTemplateFormValues)
		: ({} as IJobTemplateFormValues);

	const isLoading =
		isJobTemplateDataLoading ||
		isLanguagesLoading ||
		isSalaryScaleLevelsLoading ||
		isJobCodeSuggestionLoading ||
		isSelectedOrgStructuresLoading;

	const languageTabs: IKbTab[] = languages.map((language) => ({
		value: language.abbreviation,
		label: language.native_name
	}));

	return {
		jobTemplateData: formattedJobTemplateData,
		jobCodeSuggestion: jobCodeSuggestion?.job_code,
		defaultLanguage: defaultLanguage?.abbreviation || 'EN',
		languageTabs,
		salaryScaleLevels: salaryScaleLevelsData || [],
		isLoading
	};
};
