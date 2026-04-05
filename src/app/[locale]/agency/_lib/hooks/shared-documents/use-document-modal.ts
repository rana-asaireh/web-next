import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useEffect} from 'react';
import {useSharedDocumentsActions} from '@agency/_lib/hooks/shared-documents/use-shared-documents-actions';
import {
	IAgencyShearedDocumentsFormData,
	IDocumentFormModalBase,
	IDocumentFormModalReturn,
	ISharedDocuments
} from '@agency/_lib/models/shared-documents.interface';
import {getDocumentFormSchema} from '@agency/_lib/utils/agency.schema';

/**
 * Hook for managing employee form modal logic
 *
 * @param props - Hook configuration
 * @param props.selectedDocument - Employee data for edit mode (undefined for create)
 * @param props.agencyId - Parent agency ID
 * @param props.onClose - Callback to close the modal
 * @returns Form state, schema, and handlers
 */
export const useDocumentModal = ({
	selectedDocument,
	onClose,
	agencyId
}: IDocumentFormModalBase): IDocumentFormModalReturn => {
	const t = useTranslations('agency');
	const isEditMode = !!selectedDocument?._id;
	const inputSchema = getDocumentFormSchema({t, isEditMode});
	const form = useZodForm<IAgencyShearedDocumentsFormData>({
		inputSchema
	});
	const handleClose = () => {
		form.reset(getDefaultValues({}));
		onClose();
	};
	const {onSubmit: submitAction, isSubmitting} = useSharedDocumentsActions({
		closeModal: handleClose
	});
	const getDefaultValues = ({document}: {document?: ISharedDocuments | null}) => {
		const {description = '', file_key = '', file_name = ''} = document ?? {};

		return {description, file_key, file_name};
	};

	useEffect(() => {
		form.reset(getDefaultValues({document: selectedDocument}));

		return () => {
			form.reset(getDefaultValues({}));
		};
	}, [selectedDocument]);

	const handleSubmit = async (formData: IAgencyShearedDocumentsFormData) => {
		const actionType = isEditMode ? 'update' : 'create';
		const payload = {
			agency: agencyId,
			...formData,
			...(isEditMode && {_id: selectedDocument?._id})
		};

		await submitAction({
			formValue: payload,
			actionType
		});
	};

	return {
		form,
		inputSchema,
		isSubmitting,
		isEditMode,
		handleSubmit,
		handleClose
	};
};
