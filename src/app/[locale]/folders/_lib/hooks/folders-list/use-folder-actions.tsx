'use client';

import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {Errors} from '@bloovo/web-core/models';
import {IFolder} from '@folders/_lib/models/folders-list.interface';

export const useFolderActions = (): {
	isLoading: boolean;
	triggerAndRevalidate: (args: {
		actionType: keyof FormActionHandlers;
		id?: string;
		payload: FieldValues;
		successMessageKey: string;
		closeModal?: () => void;
		originalData?: IFolder;
	}) => Promise<void>;
	folderActions: ({id}: {id?: string}) => FormActionHandlers;
} => {
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('folders');

	const folderActions = ({id}: {id?: string}): FormActionHandlers => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(FOLDERS_APIS.CREATE_FOLDERS, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(FOLDERS_APIS.UPDATE_FOLDERS(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, false), {
					method: 'DELETE',
					payload
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, true), {
					method: 'DELETE',
					payload
				});
			}
		};
	};

	const triggerAndRevalidate = async ({
		actionType,
		id,
		payload,
		successMessageKey,
		closeModal,
		originalData
	}: {
		actionType: keyof FormActionHandlers;
		id?: string;
		payload: FieldValues;
		successMessageKey: string;
		closeModal?: () => void;
		originalData?: IFolder;
	}): Promise<void> => {
		// Check if update action with no changes
		if (actionType === 'update' && originalData) {
			const originalName = originalData.name?.trim() || '';
			const newName = payload?.name?.trim() || '';
			if (originalName === newName) {
				// No changes detected, show message and return early
				showSuccessToast({
					message: t('no_changes_found')
				});
				closeModal?.();

				return;
			}
		}

		setIsLoading(true);
		try {
			const actions = folderActions({id});
			await actions[actionType](payload);

			await revalidateByBaseApiKeys({
				keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
				revalidate: true
			});

			showSuccessToast({
				message: t(successMessageKey, payload?.name ? {name: String(payload.name)} : {})
			});
			closeModal?.();
		} catch (error) {
			// Extract error message from Errors object (422 validation errors from fetch-adapters)
			// fetch-adapters converts 422 errors to Errors object without showing toast
			// Errors structure: {errors: [{property: string, error: {message: string, rule: string}}]}
			// We need to extract the message and show it as toast, then close modal
			let errorMessage = t('folder_name_exists');

			if (error instanceof Errors && error.errors && error.errors.length > 0) {
				// Extract message from first error: error.errors[0].error.message
				const firstError = error.errors[0];
				const errorMsg = firstError?.error?.message || '';
				if (errorMsg) {
					// Use the error message from the API (it should be a translation key like 'folder_name_exists')
					// If it matches our translation key, use it; otherwise use default
					errorMessage =
						errorMsg === 'folder_name_exists' ||
						errorMsg.includes('folder') ||
						errorMsg.includes('name') ||
						errorMsg.includes('exists')
							? t('folder_name_exists')
							: errorMsg;
				}
			} else if (error instanceof Error && error.message) {
				// Handle standard Error object
				const errorMsg = error.message;
				errorMessage =
					errorMsg === 'folder_name_exists' ||
					errorMsg.includes('folder') ||
					errorMsg.includes('name') ||
					errorMsg.includes('exists')
						? t('folder_name_exists')
						: errorMsg;
			}

			// Show toast message (fetch-adapters doesn't show toast for 422 errors)
			showDangerToast({
				message: errorMessage
			});
			// Close modal on error (different from users-group which keeps modal open)
			closeModal?.();
		} finally {
			setIsLoading(false);
		}
	};

	return {
		isLoading,
		triggerAndRevalidate,
		folderActions
	};
};
