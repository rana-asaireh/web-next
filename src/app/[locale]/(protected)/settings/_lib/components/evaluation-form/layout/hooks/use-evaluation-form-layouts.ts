import {useSearchParams} from 'next/navigation';
import {IEvaluationFormLayouts, IEvaluationFormLayoutsList} from '@settings/_lib/models/evaluation-form.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SETTINGS_EVALUATION_FORM_PERMISSIONS} from '@settings/_lib/permissions/settings.evaluation-form.permissions';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';

export const useEvaluationFormLayouts = (): IEvaluationFormLayouts => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {
		data: layoutsData,
		isLoading,
		error: layoutsError
	} = useKbFetch<IEvaluationFormLayoutsList>({
		url: `${EVALUATION_FORM_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST}?${queryString}`
	});

	const layoutsRequiredPermissions = {
		add: SETTINGS_EVALUATION_FORM_PERMISSIONS.canCreateEvaluationFormLayout().requiredPermissions || [],
		deleteRestore: SETTINGS_EVALUATION_FORM_PERMISSIONS.canDeleteEvaluationFormLayout().requiredPermissions || [],
		edit: SETTINGS_EVALUATION_FORM_PERMISSIONS.canUpdateEvaluationFormLayout().requiredPermissions || []
	};

	return {
		isLoading,
		layoutsData,
		layoutsRequiredPermissions,
		layoutsError
	} as IEvaluationFormLayouts;
};
