import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useCallback, useState} from 'react';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {USERS_ADMIN_LINKS} from '@users/_lib/constants/api';
import {IImportUserError} from '@users/_lib/models/import-users.interface';

import {IUseImportUsersModal} from '@settings/_lib/models/settings.users.interface';
import {getImportUsersModalSchema} from '@/app/[locale]/settings/_lib/utils/users/users-list/user-modal.schema';
import {
	getErrorMessages,
	parseExcelFile
} from '@/app/[locale]/settings/_lib/utils/users/users-list/user-list-import.settings';

export const useImportUsersModal = (): IUseImportUsersModal => {
	const t = useTranslations('settings_users_list');
	const [isLoading, setIsLoading] = useState(false);
	const [errorsList, setErrorsList] = useState<IImportUserError[]>([]);

	const inputsSchema: InputSchema[] = getImportUsersModalSchema();

	const methods = useZodForm({
		inputSchema: inputsSchema
	});

	const usersFile = methods.watch('usersFile');
	const isSubmitButtonDisabled = !usersFile;

	const onSubmit = async (
		fieldData: FieldValues,
		{onClose}: {onClose: () => void}
	) => {
		try {
			// setDisableDoneButton(true);
			setIsLoading(true);
			setErrorsList([]);
			const file = fieldData?.usersFile as
				| string
				| string[]
				| File
				| File[];
			const selected = Array.isArray(file) ? file[0] : file;

			const usersList = await parseExcelFile({file: selected});
			const {errors} = await kbFetch<{errors?: IImportUserError[]}>(
				USERS_ADMIN_LINKS.IMPORT_USERS,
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
			onClose();
		} catch (error) {
			const globalErrors =
				(error as Errors)?.errors ||
				(error as {errors?: Array<unknown>})?.errors ||
				[];

			if (Array.isArray(globalErrors) && globalErrors.length) {
				const mappedErrors = getErrorMessages(globalErrors);
				setErrorsList(mappedErrors);
			} else {
				const message =
					(error as {message?: string})?.message || 'Error';
				showDangerToast({message});
			}
		} finally {
			setIsLoading(false);
			// setDisableDoneButton(false);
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

	const resetForm = useCallback(() => {
		methods.reset();
		setErrorsList([]);
	}, [methods]);

	return {
		methods,
		inputsSchema,
		isLoading,
		errorsList,
		onSubmit,
		getFormattedErrorMessage,
		clearErrors: () => setErrorsList([]),
		isSubmitButtonDisabled,
		resetForm
	};
};
