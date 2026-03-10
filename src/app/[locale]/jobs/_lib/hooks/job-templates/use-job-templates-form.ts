import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	IJobTemplateFormValues,
	IUseJobTemplatesFormReturn
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import useJobTemplatesActions from './use-job-templates-actions';
import {useTranslations} from 'next-intl';
import {
	getJobTemplateBasicDetailsSchema,
	getJobTemplateExperienceSchema,
	getJobTemplateLanguagesInputsSchema
} from '@jobs/_lib/utils/job-templates/job-templates-schema';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {JOB_TEMPLATES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {useRouteHistory} from '@bloovo/web-core/hooks';
import {
	convertSelectedUnitsObjectToArrayAndExtractNonEmptyValues,
	mapAdminsByLevel
} from '@jobs/_lib/utils/job-templates/job-templates';

export const useJobTemplatesForm = ({
	templateData,
	jobCodeSuggestion,
	defaultLanguage
}: {
	templateData?: IJobTemplateFormValues;
	jobCodeSuggestion?: number;
	defaultLanguage: string;
}): IUseJobTemplatesFormReturn => {
	const t = useTranslations('job_templates');
	const {onSubmit: onFormSubmit, isSubmittingJobTemplates} = useJobTemplatesActions({});
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const inputSchemas = [
		...getJobTemplateBasicDetailsSchema({
			t,
			isDefaultLanguage: true,
			locale: defaultLanguage,
			activeTab: defaultLanguage
		}),
		...getJobTemplateExperienceSchema({t}),
		getJobTemplateLanguagesInputsSchema({t, locale: defaultLanguage})
	];
	const form = useZodForm<IJobTemplateFormValues>({
		defaultValues: (templateData || {
			title: '',
			job_code: jobCodeSuggestion?.toString() || '',
			languages: []
		}) as IJobTemplateFormValues,
		inputSchema: inputSchemas,
		validateDependencyFields: true
	});

	const onSubmit = async (data: IJobTemplateFormValues): Promise<void> => {
		const defaultLangData = data.translations?.[defaultLanguage] || {};
		const payload = {
			...data,
			job_requirements: defaultLangData?.job_requirements || undefined,
			job_description: defaultLangData?.job_description || undefined,
			job_title: defaultLangData?.job_title || undefined,
			salary_scale_units: convertSelectedUnitsObjectToArrayAndExtractNonEmptyValues(data.salary_scale_units),
			org_structure_units: convertSelectedUnitsObjectToArrayAndExtractNonEmptyValues(data.org_structure_units),
			hiring_managers: mapAdminsByLevel(data.hiring_managers, data.org_structure_units),
			business_partners: mapAdminsByLevel(data.business_partners, data.org_structure_units),
			approvers: mapAdminsByLevel(data.approvers, data.org_structure_units),
			// if years_of_experience_[from/to] is empty set it to null so that BE can detect it as null
			years_of_experience_from: data.years_of_experience_from || null,
			years_of_experience_to: data.years_of_experience_to || null,
			...(templateData ? {_id: templateData._id} : {})
		};
		await onFormSubmit({formValue: payload, actionType: templateData ? 'update' : 'create'});
		redirectToPreviousRoute({defaultRoute: getRouteWithLocale({route: JOB_TEMPLATES_ROUTES.JOB_TEMPLATES})});
	};

	return {
		form,
		isSubmitting: isSubmittingJobTemplates,
		onSubmit
	};
};
