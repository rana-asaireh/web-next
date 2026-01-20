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
	const t = useTranslations('folders');
	const {setErrors} = useError();
	const [isLoadingSubmitFolder, setIsLoadingSubmitFolder] = useState(false);
	const [selectedFolder, setSelectedFolder] = useState<IFolder | undefined>(undefined);
	const [isOpenFolderModal, {open: openFolderModal, close: closeFolderModal}] = useDisclosure(false);
	const getSuccessMessage = ({
		actionType,
		name
	}: {
		actionType: ISubmitFolderArgs['actionType'];
		name: string;
	}): string => {
		switch (actionType) {
			case 'create':
				return t('folder_added_successfully', {name});
			case 'update':
				return t('folder_updated_successfully', {name});
			case 'delete':
				return t('folder_deleted_successfully', {name});
			case 'restore':
				return t('folder_restored_successfully', {name});
		}
	};
	// API ACTIONS
	const folderActions = ({id}: {id?: string}): FormActionHandlers => {
		return {
			create: async (payload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.CREATE_FOLDERS, {
					method: 'POST',
					payload
				});
			},
			update: async (payload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.UPDATE_FOLDERS(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async (payload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, false), {
					method: 'DELETE',
					payload
				});
			},
			restore: async (payload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(id!, true), {
					method: 'DELETE',
					payload
				});
			}
		};
	};
	// FORM SUBMIT
	const submitFolder = async ({actionType, payload, closeModal, resetForm}: ISubmitFolderArgs): Promise<void> => {
		setIsLoadingSubmitFolder(true);
		try {
			const actions = folderActions({id: payload._id});
			await actions[actionType](payload);
			showSuccessToast({
				message: getSuccessMessage({
					actionType,
					name: payload.name
				})
			});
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
	// UI HANDLERS (merged)
	const handleCreateClick = (): void => {
		setSelectedFolder(undefined);
		openFolderModal();
	};
	const handleClickEdit = (folder: IFolder): void => {
		setSelectedFolder(folder);
		openFolderModal();
	};
	const handleCloseModal = (): void => {
		closeFolderModal();
		setSelectedFolder(undefined);
	};

	return {
		// original API
		isLoadingSubmitFolder,
		submitFolder,
		folderActions,
		// merged UI state
		isOpenFolderModal,
		selectedFolder,
		// merged handlers
		handleCreateClick,
		handleCloseModal,
		handleClickEdit
	};
};
