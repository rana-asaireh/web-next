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

export const useSharedDocuments = ({agencyId}: {agencyId: string}): ISharedDocumentsReturn => {
	const searchParams = useSearchParams();
	const [isCreateDocModalOpen, {open: openCreateDocModal, close: closeCreateDocModal}] = useDisclosure(false);
	const [selectedDocument, setSelectedDocument] = useState<ISharedDocuments | null>(null);
	const {onSubmit} = useSharedDocumentsActions({closeModal: openCreateDocModal});
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {data, isLoading} = useKbFetch<ISharedDocumentsList>({
		url: `${AGENCY_APIS.GET_SHARED_DOCUMENTS({agencyId})}?${queryString}`,
		shouldHitApi: !!agencyId
	});

	const documentsList = data;
	const page = documentsList?.page || 1;
	const totalPages = documentsList?.totalPages || 1;
	// const sharedDocumentsRequiredPermissions = {
	// 	add: [],
	// 	edit: AGENCY_EMPLOYEE_PERMISSIONS.canUpdateEmployee().requiredPermissions || [],
	// 	deleteRestore: AGENCY_EMPLOYEE_PERMISSIONS.canDeleteRestoreEmployee().requiredPermissions || []
	// };
	const sharedDocumentsRequiredPermissions = {
		add: [],
		edit: [],
		deleteRestore: []
	};

	const onClickEditButton = ({document}: {document: ISharedDocuments}) => {
		setSelectedDocument(document);
		openCreateDocModal();
	};
	const onCloseEmployeeForm = () => {
		setSelectedDocument(null);
		closeCreateDocModal();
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
		page,
		totalPages,
		onClickDeleteButton,
		onClickEditButton,
		sharedDocumentsRequiredPermissions,
		isCreateDocModalOpen,
		onCloseEmployeeForm,
		openCreateDocModal,
		selectedDocument
	};
};
