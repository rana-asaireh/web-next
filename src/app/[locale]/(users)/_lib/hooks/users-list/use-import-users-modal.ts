import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useCallback, useState} from 'react';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {Errors, IErrorMessage} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {IImportAdminUserError} from '@/app/[locale]/(users)/_lib/models/import-admin-users.interface';
import {IUseImportAdminUsersModal} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {
	getErrorMessagesForUsersImport,
	getDataFromExcelFileForUsersImport
} from '@users/_lib/utils/admin-users-list-settings';
import {getImportAdminUsersModalSchema} from '@users/_lib/utils/admin-users-list-settings-schema';

export const useImportUsersModal = (): IUseImportAdminUsersModal => {
	const t = useTranslations('users_list');
	const [isLoading, setIsLoading] = useState(false);
	const [errorsList, setErrorsList] = useState<IImportAdminUserError[]>([]);
	const [isUploadingFile, setIsUploadingFile] = useState(false);
	const inputsSchema: InputSchema[] = getImportAdminUsersModalSchema();
	const methods = useZodForm({
		inputSchema: inputsSchema
	});

	const handleFormError = (error: unknown) => {
		const globalErrors =
			(error as Errors)?.errors ||
			(error as {errors?: IErrorMessage[]})?.errors ||
			[];

		if (Array.isArray(globalErrors) && globalErrors.length) {
			const mappedErrors = getErrorMessagesForUsersImport(globalErrors);
			setErrorsList(mappedErrors);
		} else {
			const message = (error as {message?: string})?.message || 'Error';
			showDangerToast({message});
		}
	};

	const onSubmit = async (
		fieldData: FieldValues,
		{onClose}: {onClose: () => void}
	) => {
		try {
			setIsLoading(true);
			setErrorsList([]);
			const file = fieldData?.usersFile;
			const usersList = await getDataFromExcelFileForUsersImport({file});
			const {errors} = await kbFetch<{errors?: IImportAdminUserError[]}>(
				ADMIN_USERS_APIS.IMPORT_USERS,
				{
					method: 'POST',
					payload: usersList
				}
			);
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

	const getFormattedErrorMessage = ({
		error
	}: {
		error: IImportAdminUserError;
	}): string => {
		const linePrefix =
			error.line !== undefined ? `#${(error.line || 0) + 1}: ` : '';

		return `${linePrefix}${error.message || error.msg || ''}`;
	};

	const handleFileUploadStart = useCallback(() => {
		setIsUploadingFile(true);
	}, []);

	const handleFileUploadEnd = useCallback(() => {
		setIsUploadingFile(false);
	}, []);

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
