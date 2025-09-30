'use client';

import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {DYNAMIC_DOCUMENTS_API} from '../constants/api';
import {
	IDynamicDocument,
	IDynamicDocuments,
	IDynamicDocumentsList
} from '@settings/_lib/models/dynamic-documents-interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useDynamicDocuments = (): IDynamicDocuments => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const t = useTranslations('dynamic_document');
	const queryString = searchParams.toString();
	const {data: documentsData, isLoading} = useKbFetch<IDynamicDocumentsList>({
		url: `${DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_LIST}?${queryString}`,
		swrOptions: {keepPreviousData: true}
	});
	const isFirstPageLoad = isLoading && !documentsData;

	const handleEdit = ({docId}: {docId: string}) => {
		router.push(ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE(docId));
	};

	const revalidateAdminAccessRequestsData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [
				`${DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_LIST}${queryString}`
			],
			revalidate: true
		});
	};

	const handleDeleteConfirm = async ({item}: {item: IDynamicDocument}) => {
		if (!item) return;
		const {_id, deleted} = item;
		await kbFetch(
			`${DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_DELETE({_id, deleted})}`,
			{
				method: 'DELETE'
			}
		);
		await revalidateAdminAccessRequestsData();
		showSuccessToast({
			message: t(
				deleted
					? 'dynamic_document_restored_successfully'
					: 'dynamic_document_deleted_successfully'
			)
		});
	};

	const dynamicRequiredPermissions = {
		add:
			SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettingsPage()
				.requiredPermissions || [],
		deleteRestore:
			SETTINGS_OFFERS_PERMISSIONS.canDeleteDynamicDocumentsSettingsPage()
				.requiredPermissions || [],
		edit:
			SETTINGS_OFFERS_PERMISSIONS.canEditDynamicDocumentsSettingsPage()
				.requiredPermissions || []
	};

	return {
		isLoading,
		handleDeleteConfirm,
		handleEdit,
		documentsData,
		dynamicRequiredPermissions,
		isFirstPageLoad
	};
};
