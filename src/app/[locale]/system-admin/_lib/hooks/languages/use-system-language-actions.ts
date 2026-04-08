'use client';

import {useEffect, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useDisclosure} from '@mantine/hooks';
import {useError} from '@bloovo/web-core/hooks';
import {handleFormErrors} from '@bloovo/web-core/error';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {SYSTEM_LANGUAGES_APIS} from '@system-admin/_lib/constants/apis';
import {
	ISystemLanguage,
	ISystemLanguageCardItem,
	IUseSystemLanguageActions,
	IUseSystemLanguageActionsProps,
	ISystemLanguageFormSubmitArgs,
	ISystemLanguageFormValues,
	ISystemLanguagesResponse
} from '@system-admin/_lib/models/system-language.interface';
import {
	getSystemLanguageDefaultValues,
	getSystemLanguageFormSchema,
	normalizeSystemLanguagePayload
} from '@system-admin/_lib/utils/languages';
import {ActionType} from '@core-adapter/_lib/model/form.type';

export const useSystemLanguageActions = ({
	language,
	onClose
}: IUseSystemLanguageActionsProps = {}): IUseSystemLanguageActions => {
	const t = useTranslations('languages');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const status = searchParams.get('status') || 'active';
	const isEditMode = !!language?._id;
	const inputSchema = getSystemLanguageFormSchema({t, isEdit: isEditMode});
	const methods = useZodForm<ISystemLanguageFormValues>({
		inputSchema
	});

	if (!params.get('page')) params.append('page', '1');
	if (!params.get('status')) params.append('status', 'active');
	if (!params.get('limit')) params.append('limit', '10');
	if (!params.get('sort')) params.append('sort', 'created_at:desc');

	const url = `${SYSTEM_LANGUAGES_APIS.LIST}?${params.toString()}`;
	const {
		data,
		isLoading,
		error: fetchError
	} = useKbFetch<ISystemLanguagesResponse>({
		url
	});
	const normalizedData = data
		? {
				...data,
				docs: (data.docs || []).map((language) => ({
					...language,
					deleted: status === 'deleted' ? true : status === 'active' ? false : !!language.deleted
				}))
			}
		: undefined;
	const {error, setErrors, resetErrors} = useError();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [selectedLanguage, setSelectedLanguage] = useState<ISystemLanguage | null>(null);
	const [isEditModalOpened, {open: openEditModal, close: closeEditModal}] = useDisclosure(false);

	useEffect(() => {
		methods.reset(getSystemLanguageDefaultValues(language));
	}, [methods, language]);

	const successMessageMap: Record<ActionType, string> = {
		create: 'added_successfully',
		update: 'updated_successfully',
		delete: 'deleted_successfully',
		restore: 'restored_successfully'
	};

	const revalidateLanguages = async (): Promise<void> => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [SYSTEM_LANGUAGES_APIS.RESOURCE, SETTINGS_API_LINKS.DICTIONARY_LANGUAGES],
			revalidate: true
		});
	};

	const saveLanguage = async ({values, language}: ISystemLanguageFormSubmitArgs): Promise<boolean> => {
		resetErrors();
		setIsSubmitting(true);

		try {
			const payload = normalizeSystemLanguagePayload({
				values: values as ISystemLanguageFormValues,
				isEdit: Boolean(language)
			});

			const actionType: ActionType = language ? 'update' : 'create';

			await kbFetch(language ? SYSTEM_LANGUAGES_APIS.UPDATE(language._id) : SYSTEM_LANGUAGES_APIS.CREATE, {
				method: language ? 'PUT' : 'POST',
				payload
			});

			await revalidateLanguages();

			showSuccessToast({
				message: t(successMessageMap[actionType])
			});

			return true;
		} catch (actionError) {
			setErrors(actionError as Error);

			return false;
		} finally {
			setIsSubmitting(false);
		}
	};

	const deleteOrRestoreLanguage = async ({
		language,
		actionType
	}: {
		language: ISystemLanguage;
		actionType: string;
	}): Promise<boolean> => {
		resetErrors();
		setIsSubmitting(true);

		try {
			const restore = actionType !== 'delete';

			const finalAction: ActionType = restore ? 'restore' : 'delete';

			await kbFetch(
				SYSTEM_LANGUAGES_APIS.DELETE({
					id: language._id,
					restore
				}),
				{method: 'DELETE'}
			);

			await revalidateLanguages();

			showSuccessToast({
				message: t(successMessageMap[finalAction])
			});

			return true;
		} catch (actionError) {
			setErrors(actionError as Error);

			return false;
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleEdit = ({item}: {item: ISystemLanguageCardItem}): void => {
		setSelectedLanguage(item);
		openEditModal();
	};

	const handleClose = (): void => {
		methods.reset(getSystemLanguageDefaultValues());
		methods.clearErrors();
		onClose?.();
	};

	const handleSubmit = async (): Promise<void> => {
		const onSubmit = async (values: ISystemLanguageFormValues): Promise<void> => {
			const isSuccess = await saveLanguage({
				values,
				language
			});

			if (isSuccess) {
				handleClose();
			}
		};

		return await methods.handleSubmit(onSubmit, handleFormErrors)();
	};

	const handleDelete = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: ISystemLanguageCardItem;
	}): Promise<void> => {
		await deleteOrRestoreLanguage({
			language: item,
			actionType
		});
	};

	return {
		data: normalizedData,
		isLoading,
		fetchError,
		url,
		saveLanguage,
		deleteOrRestoreLanguage,
		selectedLanguage,
		isEditModalOpened,
		handleEdit,
		handleDelete,
		closeEditModal,
		isSubmitting,
		error,
		methods,
		inputSchema,
		isEditMode,
		handleSubmit,
		handleClose
	};
};

export default useSystemLanguageActions;
