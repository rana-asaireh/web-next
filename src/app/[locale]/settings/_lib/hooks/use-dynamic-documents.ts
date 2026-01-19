import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useMutateElasticListCaches} from '@core-adapter/_lib/hooks/use-mutate-elastic-list-caches';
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
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const shouldIncludeDynamicDocumentsByStatus = ({status, item}: {status: string; item: IDynamicDocument}): boolean => {
	if (status === 'all') return true;
	if (status === 'deleted') return item.deleted;

	return !item.deleted;
};

/**
 * Manages Dynamic Documents list data and actions (edit/create/delete/restore).
 *
 * - Fetches the paginated list based on current URL query params.
 * - Optimistically updates SWR cached lists on delete/restore, and revalidates only the current list key to keep pagination consistent.
 */
export const useDynamicDocuments = (): IDynamicDocuments => {
	const router = useRouter();
	const {mutateElasticListCaches} = useMutateElasticListCaches();

	const t = useTranslations('dynamic_document');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const dynamicDocumentsListKey = `${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST}?${queryString}`;
	const {
		data: documentsData,
		isLoading,
		error: documentsError
	} = useKbFetch<IDynamicDocumentsList>({
		url: dynamicDocumentsListKey
	});

	const handleEdit = ({docId}: {docId: string}) => {
		router.push(
			getRouteWithLocale({
				route: ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE.replace('[dynamicDocumentId]', docId)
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

	const handleDeleteConfirm = async ({item}: {item: IDynamicDocument}) => {
		if (!item) return;

		const {_id, deleted} = item;
		await kbFetch(`${DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_DELETE({_id, deleted})}`, {
			method: 'DELETE'
		});

		await mutateElasticListCaches<IDynamicDocument, IDynamicDocumentsList>({
			baseApiKey: DYNAMIC_DOCUMENTS_API_LINKS.DYNAMIC_DOCUMENTS_LIST,
			updatedItem: {...item, deleted: !deleted},
			getItemId: ({item}) => item._id,
			shouldIncludeItem: shouldIncludeDynamicDocumentsByStatus,
			currentListKeyToRevalidate: dynamicDocumentsListKey
		});
		showSuccessToast({
			message: t(deleted ? 'dynamic_document_restored_successfully' : 'dynamic_document_deleted_successfully')
		});
	};

	const dynamicDocumentsRequiredPermissions = {
		add: SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings().requiredPermissions || [],
		deleteRestore: SETTINGS_OFFERS_PERMISSIONS.canDeleteDynamicDocumentsSettingsPage().requiredPermissions || [],
		edit: SETTINGS_OFFERS_PERMISSIONS.canUpdateDynamicDocumentsSettings().requiredPermissions || []
	};

	return {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		documentsData,
		dynamicDocumentsRequiredPermissions,
		handleCreateDoc,
		documentsError
	};
};
