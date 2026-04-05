import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {AGENCY_APIS} from '@agency/_lib/constants/apis';
import {
	ISharedDocuments,
	ISharedDocumentsList,
	ISharedDocumentsReturn
} from '@agency/_lib/models/shared-documents.interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {useSharedDocumentsActions} from '@agency/_lib/hooks/shared-documents/use-shared-documents-actions';
import {useDisclosure} from '@mantine/hooks';
import {useState} from 'react';
import {AGENCY_PERMISSIONS} from '@agency/_lib/permissions/agency.permissions';

export const useSharedDocuments = ({agencyId}: {agencyId: string}): ISharedDocumentsReturn => {
	const searchParams = useSearchParams();
	const [isCreateDocModalOpen, {open: openCreateDocModal, close: closeCreateDocModal}] = useDisclosure(false);
	const [selectedDocument, setSelectedDocument] = useState<ISharedDocuments | null>(null);
	const {onSubmit} = useSharedDocumentsActions({});
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {data: documentsList, isLoading} = useKbFetch<ISharedDocumentsList>({
		url: `${AGENCY_APIS.GET_SHARED_DOCUMENTS({agencyId})}?${queryString}`,
		shouldHitApi: !!agencyId
	});

	const onClickEditButton = ({document}: {document: ISharedDocuments}) => {
		setSelectedDocument(document);
		openCreateDocModal();
	};
	const onCloseEmployeeForm = () => {
		setSelectedDocument(null);
		closeCreateDocModal();
	};

	const requiredPermissions = {
		add: AGENCY_PERMISSIONS.canCreateAgencySharedDocuments().requiredPermissions || [],
		deleteRestore: AGENCY_PERMISSIONS.canDeleteAgencySharedDocuments().requiredPermissions || [],
		edit: AGENCY_PERMISSIONS.canEditAgencySharedDocuments().requiredPermissions || []
	};
	const onClickDeleteButton = async ({
		document,
		actionType
	}: {
		document: ISharedDocuments;
		actionType: ActionType;
	}) => {
		await onSubmit({
			formValue: {agencyId, ...document},
			actionType: actionType as ActionType
		});
	};

	return {
		documentsList,
		isLoading,
		onClickDeleteButton,
		onClickEditButton,
		isCreateDocModalOpen,
		onCloseEmployeeForm,
		openCreateDocModal,
		selectedDocument,
		requiredPermissions
	};
};
