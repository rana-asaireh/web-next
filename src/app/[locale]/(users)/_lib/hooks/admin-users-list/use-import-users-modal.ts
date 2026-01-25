import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useCallback, useState} from 'react';
import {kbFetch, showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors, IErrorMessage} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {IImportAdminUserError} from '@users/_lib/models/import-admin-users.interface';
import {IUseImportAdminUsersModal} from '@users/_lib/models/admin-users-list.interface';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {
	getErrorMessagesForUsersImport,
	getDataFromExcelFileForUsersImport
} from '@users/_lib/utils/admin-users-list-settings';
import {getImportAdminUsersModalSchema} from '@users/_lib/utils/admin-users-list-settings-schema';

/**
 * Manages the import users modal state and submission logic.
 *
 * This hook handles:
 * - File upload form state and validation
 * - Excel file parsing and API submission
 * - Import error handling and display
 * - Upload progress tracking
 *
 * @returns Form methods, schema, loading states, error handling, and submission handlers.
 */
export const useImportUsersModal = (): IUseImportAdminUsersModal => {
	const t = useTranslations('users_list');

	// Loading state for form submission
	const [isLoading, setIsLoading] = useState(false);
	// List of import errors returned from the API
	const [errorsList, setErrorsList] = useState<IImportAdminUserError[]>([]);
	// Tracks file upload progress
	const [isUploadingFile, setIsUploadingFile] = useState(false);

	// Form schema for the file upload input
	const inputsSchema: InputSchema[] = getImportAdminUsersModalSchema();
	const methods = useZodForm({
		inputSchema: inputsSchema
	});

	/**
	 * Handles errors from the import API.
	 * Maps API errors to display format or shows a generic toast for unexpected errors.
	 * @param error - The error object from the API call
	 */
	const handleFormError = (error: unknown) => {
		const globalErrors = (error as Errors)?.errors || (error as {errors?: IErrorMessage[]})?.errors || [];

		// Display mapped errors if available, otherwise show generic toast
		if (Array.isArray(globalErrors) && globalErrors.length) {
			const mappedErrors = getErrorMessagesForUsersImport(globalErrors);
			setErrorsList(mappedErrors);
		} else {
			const message = (error as {message?: string})?.message || 'Error';
			showDangerToast({message});
		}
	};

	/**
	 * Handles form submission for user import.
	 * Parses the Excel file, sends data to the API, and handles success/error states.
	 * @param fieldData - The form field values containing the uploaded file
	 * @param options.onClose - Callback to close the modal on success
	 */
	const onSubmit = async (fieldData: FieldValues, {onClose}: {onClose: () => void}) => {
		try {
			setIsLoading(true);
			setErrorsList([]);

			// Parse Excel file and extract user data
			const file = fieldData?.usersFile;
			const usersList = await getDataFromExcelFileForUsersImport({file});

			// Submit parsed data to the import API
			const {errors} = await kbFetch<{errors?: IImportAdminUserError[]}>(ADMIN_USERS_APIS.IMPORT_USERS, {
				method: 'POST',
				payload: usersList
			});

			// Display row-level errors if returned
			if (errors && errors.length) {
				setErrorsList(errors);

				return;
			}

			showSuccessToast({
				message: t('import_users_modal_success_message')
			});
			resetForm();
			onClose();
		} catch (error) {
			handleFormError(error);
		} finally {
			setIsLoading(false);
		}
	};

	/**
	 * Formats an import error for display with line number prefix.
	 * @param options.error - The error object to format
	 * @returns Formatted error message with line number (1-indexed)
	 */
	const getFormattedErrorMessage = ({error}: {error: IImportAdminUserError}): string => {
		// Convert 0-indexed line to 1-indexed for user display
		const linePrefix = error.line !== undefined ? `#${(error.line || 0) + 1}: ` : '';

		return `${linePrefix}${error.message || error.msg || ''}`;
	};

	/**
	 * Callback to track when file upload starts.
	 */
	const handleFileUploadStart = useCallback(() => {
		setIsUploadingFile(true);
	}, []);

	/**
	 * Callback to track when file upload ends.
	 */
	const handleFileUploadEnd = useCallback(() => {
		setIsUploadingFile(false);
	}, []);

	/**
	 * Resets the form to its initial state.
	 * Clears file input, errors, and upload status.
	 */
	const resetForm = useCallback(() => {
		methods.reset({usersFile: undefined});
		setErrorsList([]);
		setIsUploadingFile(false);
	}, [methods]);

	return {
		methods,
		inputsSchema,
		isLoading,
		errorsList,
		onSubmit,
		getFormattedErrorMessage,
		clearErrors: () => setErrorsList([]),
		isUploadingFile,
		resetForm,
		handleFileUploadStart,
		handleFileUploadEnd
	};
};
