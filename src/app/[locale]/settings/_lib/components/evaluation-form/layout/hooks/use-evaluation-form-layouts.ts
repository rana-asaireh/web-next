import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {EVALUATION_FORM_LAYOUTS_API_LINKS} from '../../../../constants/api';
import {
	IEvaluationFormLayout,
	IEvaluationFormLayouts,
	IEvaluationFormLayoutsList
} from '@settings/_lib/models/evaluation-form-layouts-interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {SETTINGS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.builder.permissions';
import {useSWRConfig} from 'swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useEvaluationFormLayouts = (): IEvaluationFormLayouts => {
	const router = useRouter();
	const {mutate} = useSWRConfig();

	const t = useTranslations('evaluation_form_layout');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const {
		data: layoutsData,
		isLoading,
		error: layoutsError
	} = useKbFetch<IEvaluationFormLayoutsList>({
		url: `${EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST}?${queryString}`
	});

	const handleEdit = ({layoutId}: {layoutId: string}) => {
		router.push(
			getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.EVALUATION_FORM_LAYOUTS_UPDATE.replace(
					'[evaluationFormLayoutId]',
					layoutId
				)
			})
		);
	};
	const handleCreateLayout = () => {
		router.push(
			getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.EVALUATION_FORM_LAYOUTS_CREATE
			})
		);
	};
	const revalidateEvaluationFormLayoutsList = async () => {
		await mutate(`${EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_LIST}?${queryString}`);
	};

	const handleDeleteConfirm = async ({item}: {item: IEvaluationFormLayout}) => {
		if (!item) return;

		const {_id, deleted} = item;
		await kbFetch(`${EVALUATION_FORM_LAYOUTS_API_LINKS.EVALUATION_FORM_LAYOUTS_DELETE({_id, deleted})}`, {
			method: 'DELETE'
		});
		await revalidateEvaluationFormLayoutsList();
		showSuccessToast({
			message: t(
				deleted ? 'evaluation_form_layout_restored_successfully' : 'evaluation_form_layout_deleted_successfully'
			)
		});
	};

	const layoutsRequiredPermissions = {
		add: SETTINGS_BUILDER_PERMISSIONS.canCreateEvaluationFormLayout().requiredPermissions || [],
		deleteRestore: SETTINGS_BUILDER_PERMISSIONS.canDeleteEvaluationFormLayout().requiredPermissions || [],
		edit: SETTINGS_BUILDER_PERMISSIONS.canUpdateEvaluationFormLayout().requiredPermissions || []
	};

	return {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		layoutsData,
		layoutsRequiredPermissions,
		handleCreateLayout,
		layoutsError
	};
};
