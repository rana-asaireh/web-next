'use client';

import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast, showWarningToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {IUseFolderActionsReturn, ISubmitFolderFunArgs} from '@/app/[locale]/folders/_lib/models/folder.interface';

export const useFolderActions = (): IUseFolderActionsReturn => {
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors} = useError();
	const t = useTranslations('folders');
	const folderActions = ({id, successMessageKey}: {id?: string; successMessageKey?: string}): FormActionHandlers => {
		return {
			create: async (actionPayload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.CREATE_FOLDERS, {
					method: 'POST',
					payload: actionPayload
				});
				if (successMessageKey) {
					showSuccessToast({
						message: t(successMessageKey, actionPayload?.name ? {name: String(actionPayload.name)} : {})
					});
				}
			},
			update: async (actionPayload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.UPDATE_FOLDERS(id!), {
					method: 'PUT',
					payload: actionPayload
				});
				if (successMessageKey) {
					showSuccessToast({
						message: t(successMessageKey, actionPayload?.name ? {name: String(actionPayload.name)} : {})
					});
				}
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, false), {
					method: 'DELETE',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
					revalidate: true
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, true), {
					method: 'DELETE',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
					revalidate: true
				});
			}
		};
	};
	const submitFolderFun = async ({
		actionType,
		id,
		payload,
		successMessageKey,
		closeModal,
		resetForm,
		folder
	}: ISubmitFolderFunArgs): Promise<void> => {
		if (isLoading) {
			return;
		}
		// Check if updating without changes
		if (actionType === 'update' && folder && payload?.name === folder.name) {
			showWarningToast({
				message: t('no_changes_found')
			});
			closeModal?.();

			return;
		}
		setIsLoading(true);
		try {
			const actions = folderActions({id, successMessageKey});
			await actions[actionType](payload);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
				revalidate: true
			});
			if (resetForm) {
				resetForm({
					name: folder?.name ?? ''
				});
			}
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	return {
		isLoading,
		submitFolderFun,
		folderActions
	};
};
