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
import {mutate} from 'swr';
import {ADMIN_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const useDynamicDocuments = (): IDynamicDocuments => {
	const router = useRouter();
	const searchParams = useSearchParams();
	const t = useTranslations('dynamic_document');
	const queryString = searchParams.toString();
	const {data: documentsData, isLoading} = useKbFetch<IDynamicDocumentsList>({
		url: `${DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_LIST}?${queryString}`
	});

	const handleEdit = ({docId}: {docId: string}) => {
		router.push(ADMIN_SETTINGS_ROUTES.DYNAMIC_DOCUMENTS_UPDATE(docId));
	};

	const revalidateAdminAccessRequestsData = async () => {
		await mutate(DYNAMIC_DOCUMENTS_API.DYNAMIC_DOCUMENTS_LIST);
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
		showSuccessToast({
			message: t(
				deleted
					? 'dynamic_document_restored_successfully'
					: 'dynamic_document_deleted_successfully'
			)
		});
		await revalidateAdminAccessRequestsData();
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
		dynamicRequiredPermissions
	};
};
