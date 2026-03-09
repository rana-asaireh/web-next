import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useRouter, useSearchParams} from 'next/navigation';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {JOB_TEMPLATES_ROUTES} from '@settings/_lib/constants/routes.constants';
import useJobTemplatesActions from '@settings/_lib/hooks/job-templates/use-job-templates-actions';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@settings/_lib/permissions/settings.job-templete.permissions';
import {IJobTemplatesInterfaceList, IJobTemplatesReturns} from '@settings/_lib/models/job-templates.interface';

export const useJobTemplates = (): IJobTemplatesReturns => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {isSubmittingJobTemplates, onSubmit} = useJobTemplatesActions({queryString});
	const {
		data: jobTemplatesData,
		isLoading,
		error: jobTemplatesError
	} = useKbFetch<IJobTemplatesInterfaceList>({
		url: `${JOB_TEMPLATES_APIS.GET_JOB_TEMPLATES_LIST}?${queryString}`
	});
	const jobTemplatesRequiredPermissions = {
		add: USER_JOB_TEMPLATE_PERMISSIONS.canCreateJobTemplates().requiredPermissions ?? [],
		deleteRestore: USER_JOB_TEMPLATE_PERMISSIONS.canDeleteJobTemplates().requiredPermissions ?? [],
		edit: USER_JOB_TEMPLATE_PERMISSIONS.canUpdateJobTemplates().requiredPermissions ?? []
	};
	const onClickEditButton = ({jobTemplateId}: {jobTemplateId: string}) => {
		router.push(JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_UPDATE.replace('[jobTemplateId]', jobTemplateId));
	};
	const handleCreateDoc = () => {
		router.push(JOB_TEMPLATES_ROUTES.JOB_TEMPLATES_CREATE);
	};

	return {
		jobTemplatesData,
		isLoading,
		jobTemplatesError,
		jobTemplatesRequiredPermissions,
		onClickEditButton,
		handleCreateDoc,
		onSubmit,
		isSubmittingJobTemplates
	};
};
