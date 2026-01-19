'use client';

import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {IUseFolderActionsReturn, ISubmitFolderArgs, IFolder} from '@folders/_lib/models/folder.interface';

export const useFolderActions = (): IUseFolderActionsReturn => {
	const [isLoadingSubmitFolder, setIsLoadingSubmitFolder] = useState(false);
	const {setErrors} = useError();
	const t = useTranslations('folders');

	// Modal state management (shared for create and edit)
	const [isOpen, {open, close}] = useDisclosure(false);
	const [selectedFolder, setSelectedFolder] = useState<IFolder | undefined>(undefined);

	const folderActions = ({id}: {id?: string}): FormActionHandlers => {
		const handleDeleteOrRestore = async (restore: boolean, payload: FieldValues): Promise<void> => {
			await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, restore), {
				method: 'DELETE',
				payload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
				revalidate: true
			});
		};

		return {
			create: async (actionPayload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.CREATE_FOLDERS, {
					method: 'POST',
					payload: actionPayload
				});
				showSuccessToast({
					message: t(
						'folder_added_successfully',
						actionPayload?.name ? {name: String(actionPayload.name)} : {}
					)
				});
			},
			update: async (actionPayload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.UPDATE_FOLDERS(id!), {
					method: 'PUT',
					payload: actionPayload
				});
				showSuccessToast({
					message: t(
						'folder_updated_successfully',
						actionPayload?.name ? {name: String(actionPayload.name)} : {}
					)
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await handleDeleteOrRestore(false, payload);
			},
			restore: async ({...payload}: FieldValues) => {
				await handleDeleteOrRestore(true, payload);
			}
		};
	};
	const submitFolder = async ({actionType, payload, closeModal, resetForm}: ISubmitFolderArgs): Promise<void> => {
		setIsLoadingSubmitFolder(true);
		try {
			const actions = folderActions({id: payload._id});
			await actions[actionType](payload);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
				revalidate: true
			});
			resetForm?.();
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoadingSubmitFolder(false);
		}
	};

	// Create actions
	const handleCreateClick = (): void => {
		setSelectedFolder(undefined);
		open();
	};

	// Edit/Delete actions
	const handleClickEdit = (folder: IFolder): void => {
		setSelectedFolder(folder);
		open();
	};

	const handleClickDeleteOrRestore = async (folder: IFolder, actionType: 'delete' | 'restore'): Promise<void> => {
		const actions = folderActions({id: folder._id});
		await actions[actionType]({});
		const successMessageKey =
			actionType === 'restore' ? 'folder_restored_successfully' : 'folder_deleted_successfully';
		showSuccessToast({
			message: t(successMessageKey, folder?.name ? {name: String(folder.name)} : {})
		});
	};

	const handleCloseModal = (): void => {
		close();
		setSelectedFolder(undefined);
	};

	return {
		isLoadingSubmitFolder,
		submitFolder,
		folderActions,
		isOpen,
		selectedFolder,
		handleCloseModal,
		handleCreateClick,
		handleClickEdit,
		handleClickDeleteOrRestore
	};
};
