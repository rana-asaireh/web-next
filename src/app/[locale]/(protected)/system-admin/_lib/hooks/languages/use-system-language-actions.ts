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
	onCloseAction
}: {
	language?: ISystemLanguage | null;
	onCloseAction?: () => void;
}): IUseSystemLanguageActions => {
	const t = useTranslations('languages');
	const searchParams = useSearchParams();
	const status = searchParams.get('status') || 'active';
	const isEditMode = !!language?._id;
	const inputSchema = getSystemLanguageFormSchema({t, isEdit: isEditMode});
	const methods = useZodForm<ISystemLanguageFormValues>({
		inputSchema
	});

	const DEFAULT_PARAMS = {
		page: '1',
		status: 'active',
		limit: '10',
		sort: 'created_at:desc'
	};

	const finalParams = new URLSearchParams({
		...DEFAULT_PARAMS,
		...Object.fromEntries(searchParams.entries())
	});

	const url = `${SYSTEM_LANGUAGES_APIS.LIST}?${finalParams.toString()}`;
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
					deleted: status === 'deleted' || (status !== 'active' && language.deleted)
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

	const revalidateLanguages = async (): Promise<void> => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [SYSTEM_LANGUAGES_APIS.RESOURCE, SETTINGS_API_LINKS.DICTIONARY_LANGUAGES],
			revalidate: true
		});
	};

	const systemLanguageActions = () => {
		return {
			create: async ({values}: ISystemLanguageFormSubmitArgs) => {
				const payload = normalizeSystemLanguagePayload({
					values: values as ISystemLanguageFormValues,
					isEdit: false
				});

				await kbFetch(SYSTEM_LANGUAGES_APIS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({values, language}: ISystemLanguageFormSubmitArgs) => {
				const payload = normalizeSystemLanguagePayload({
					values: values as ISystemLanguageFormValues,
					isEdit: true
				});

				await kbFetch(SYSTEM_LANGUAGES_APIS.UPDATE(language!._id), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({language}: {language: ISystemLanguage}) => {
				await kbFetch(
					SYSTEM_LANGUAGES_APIS.DELETE({
						id: language._id,
						restore: false
					}),
					{method: 'DELETE'}
				);
			},
			restore: async ({language}: {language: ISystemLanguage}) => {
				await kbFetch(
					SYSTEM_LANGUAGES_APIS.DELETE({
						id: language._id,
						restore: true
					}),
					{method: 'DELETE'}
				);
			}
		};
	};

	const successMessageMap: Record<ActionType, (name: string) => string> = {
		create: (name) => t('course_created_successfully', {name}),
		update: (name) => t('course_updated_successfully', {name}),
		delete: (name) => t('course_deleted_successfully', {name}),
		restore: (name) => t('course_restored_successfully', {name})
	};
	const getSuccessMessage = ({actionType, name}: {actionType: ActionType; name: string}): string => {
		return successMessageMap[actionType](name);
	};

	const saveLanguage = async ({values, language}: ISystemLanguageFormSubmitArgs): Promise<boolean> => {
		resetErrors();
		setIsSubmitting(true);

		try {
			const actions = systemLanguageActions();
			const actionType: ActionType = language ? 'update' : 'create';
			await actions[actionType]({
				values,
				language
			});
			await revalidateLanguages();

			showSuccessToast({
				message: getSuccessMessage({
					actionType: actionType,
					name: language?.name ?? ''
				})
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
			const actions = systemLanguageActions();

			const finalAction: ActionType = actionType === 'delete' ? 'delete' : 'restore';

			await actions[finalAction]({language});

			await revalidateLanguages();
			showSuccessToast({
				message: getSuccessMessage({
					actionType: finalAction,
					name: language?.name ?? ''
				})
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
		onCloseAction?.();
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
