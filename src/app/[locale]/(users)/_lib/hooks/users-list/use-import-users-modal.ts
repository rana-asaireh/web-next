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
import {IImportUserError} from '@users/_lib/models/import-users.interface';
import {IUseImportUsersModal} from '@users/_lib/models/users-list.interface';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {
	getErrorMessagesForUsersImport,
	getDataFromExcelFileForUsersImport
} from '@users/_lib/utils/admin-users-list-settings';
import {getImportUsersModalSchema} from '../../utils/admin-users-list-settings-schema';

export const useImportUsersModal = (): IUseImportUsersModal => {
	const t = useTranslations('users_list');
	const [isLoading, setIsLoading] = useState(false);
	const [errorsList, setErrorsList] = useState<IImportUserError[]>([]);
	const [isUploadingFile, setIsUploadingFile] = useState(false);

	const inputsSchema: InputSchema[] = getImportUsersModalSchema();

	const methods = useZodForm({
		inputSchema: inputsSchema
	});

	const onSubmit = async (
		fieldData: FieldValues,
		{onClose}: {onClose: () => void}
	) => {
		try {
			setIsLoading(true);
			setErrorsList([]);
			const file = fieldData?.usersFile;
			const usersList = await getDataFromExcelFileForUsersImport({file});
			const {errors} = await kbFetch<{errors?: IImportUserError[]}>(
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
			const globalErrors =
				(error as Errors)?.errors ||
				(error as {errors?: IErrorMessage[]})?.errors ||
				[];

			if (Array.isArray(globalErrors) && globalErrors.length) {
				const mappedErrors =
					getErrorMessagesForUsersImport(globalErrors);
				setErrorsList(mappedErrors);
			} else {
				const message =
					(error as {message?: string})?.message || 'Error';
				showDangerToast({message});
			}
		} finally {
			setIsLoading(false);
		}
	};

	const getFormattedErrorMessage = ({
		error
	}: {
		error: IImportUserError;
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
