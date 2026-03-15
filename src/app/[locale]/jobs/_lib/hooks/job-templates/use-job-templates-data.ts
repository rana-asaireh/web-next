import {IKbTab} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {JOB_TEMPLATES_APIS} from '@jobs/_lib/constants/apis';
import {IJobTemplates, IUseJobTemplatesDataReturn} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {formatJobTemplateData} from '@jobs/_lib/utils/job-templates/job-templates';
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
		url: ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(jobTemplateData?.org_structure || ''),
		shouldHitApi: !!jobTemplateData?.org_structure
	});

	const formattedJobTemplateData = formatJobTemplateData({
		jobTemplateData,
		levels: selectedOrgStructures?.levels
	});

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
