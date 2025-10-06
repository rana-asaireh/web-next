import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {DYNAMIC_DOCUMENTS_API_LINKS} from '../constants/api';
import {
	IDynamicDocument,
	IDynamicDocuments,
	IDynamicDocumentsList
} from '@settings/_lib/models/dynamic-documents-interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {useSWRConfig} from 'swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useDynamicDocuments = (): IDynamicDocuments => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const {mutate} = useSWRConfig();

	const t = useTranslations('dynamic_document');
	const queryString = searchParams.toString();
	// const existingParams = new URLSearchParams({
	// 	...Object.fromEntries(searchParams),
	// 	name: searchParams.get('term') || ''
	// }).toString();

	const {data: documentsData, isLoading} = useKbFetch<IDynamicDocumentsList>({
		url: `${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST}?${queryString}`
	});

	const handleEdit = ({docId}: {docId: string}) => {
		router.push(
			getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE(docId)
			})
		);
	};
	const handleCreateDoc = () => {
		router.push(
			getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_CREATE
			})
		);
	};
	const revalidateDynamicDocumentsList = async () => {
		await mutate(
			`${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST}?${queryString}`
		);
	};

	const handleDeleteConfirm = async ({item}: {item: IDynamicDocument}) => {
		if (!item) return;

		const {_id, deleted} = item;
		await kbFetch(
			`${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_DELETE({_id, deleted})}`,
			{
				method: 'DELETE'
			}
		);
		await revalidateDynamicDocumentsList();
		showSuccessToast({
			message: t(
				deleted
					? 'dynamic_document_restored_successfully'
					: 'dynamic_document_deleted_successfully'
			)
		});
	};

	const dynamicDocumentsRequiredPermissions = {
		add:
			SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()
				.requiredPermissions || [],
		deleteRestore:
			SETTINGS_OFFERS_PERMISSIONS.canDeleteDynamicDocumentsSettingsPage()
				.requiredPermissions || [],
		edit:
			SETTINGS_OFFERS_PERMISSIONS.canUpdateDynamicDocumentsSettings()
				.requiredPermissions || []
	};

	return {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		documentsData,
		dynamicDocumentsRequiredPermissions,
		handleCreateDoc
	};
};
