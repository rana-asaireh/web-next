import {useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ROUTING_DOCS_API} from '@settings/_lib/constants/api';
import {
	IRoutingDoc,
	IRoutingDocItem,
	IRoutingDocs
} from '@settings/_lib/models/routing-docs.interface';
import {SETTINGS_ROUTING_DOCS_PERMISSIONS} from '@settings/_lib/permissions/settings.routing.docs.permissions';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useDisclosure} from '@mantine/hooks';
import {useState} from 'react';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useRoutingDocs = (): IRoutingDocs => {
	const router = useRouter();
	const [selectedPreviewDoc, setSelectedPreviewDoc] =
		useState<IRoutingDocItem | null>(null);
	const t = useTranslations('routing_docs');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	const queryString = params.toString();
	const [
		isPreviewModalContentOpened,
		{open: openPreviewModalContent, close: closePreviewModalContent}
	] = useDisclosure(false);
	const {
		data: documentsData,
		isLoading,
		error: documentError
	} = useKbFetch<IRoutingDoc>({
		url: `${ROUTING_DOCS_API.ROUTING_DOCS_LIST}${queryString}`
	});

	const onClickEditButton = ({docId}: {docId: string}) => {
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_UPDATE.replace(
					'[routingDocId]',
					docId
				)
			})
		);
	};

	const onClickCreateButton = () => {
		router.push(
			getRouteWithLocale({
				route: OFFER_SETTINGS_ROUTES.ROUTING_DOCS_CREATE
			})
		);
	};

	const routingDocsRequiredPermissions = {
		add:
			SETTINGS_ROUTING_DOCS_PERMISSIONS.canCreateRoutingDocsSettings()
				.requiredPermissions || [],
		deleteRestore:
			SETTINGS_ROUTING_DOCS_PERMISSIONS.canDeleteRoutingDocsSettingsPage()
				.requiredPermissions || [],
		edit:
			SETTINGS_ROUTING_DOCS_PERMISSIONS.canUpdateRoutingDocsSettings()
				.requiredPermissions || []
	};
	const onClickPreviewButton = ({doc}: {doc: IRoutingDocItem}) => {
		setSelectedPreviewDoc(doc);
		openPreviewModalContent();
	};
	const onClickDeleteButton = async ({
		docId,
		docName,
		deleted
	}: {
		docId: string;
		docName: string;
		deleted: boolean;
	}) => {
		if (!docId) return;

		await kbFetch(`${ROUTING_DOCS_API.DELETE_DOC({docId, deleted})}`, {
			method: 'DELETE'
		});
		await revalidateByBaseApiKeys({
			keysToRevalidate: [`${ROUTING_DOCS_API.ROUTING_DOCS_LIST}`]
		});
		showSuccessToast({
			message: t(
				deleted
					? 'restored_doc_success_body'
					: 'deleted_doc_success_body',
				{docName}
			)
		});
	};

	return {
		isLoading,
		documentsData,
		onClickCreateButton,
		routingDocsRequiredPermissions,
		onClickPreviewButton,
		closePreviewModalContent,
		isPreviewModalContentOpened,
		selectedPreviewDoc,
		onClickDeleteButton,
		onClickEditButton,
		documentError
	};
};
