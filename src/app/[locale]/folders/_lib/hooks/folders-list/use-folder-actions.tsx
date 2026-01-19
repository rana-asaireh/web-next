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

export const useFolderActions = (): IUseFolderActionsReturn & {
	// modal state
	isOpenFolderModal: boolean;
	selectedFolder: IFolder | undefined;
	// UI handlers
	handleCreateClick: () => void;
	handleClickEdit: (folder: IFolder) => void;
	handleCloseModal: () => void;
	handleClickDeleteOrRestore: (folder: IFolder, actionType: 'delete' | 'restore') => Promise<void>;
} => {
	const t = useTranslations('folders');
	const {setErrors} = useError();
	const [isLoadingSubmitFolder, setIsLoadingSubmitFolder] = useState(false);
	const [selectedFolder, setSelectedFolder] = useState<IFolder | undefined>(undefined);
	const [isOpenFolderModal, {open, close}] = useDisclosure(false);
	// API ACTIONS
	const folderActions = ({id}: {id?: string}): FormActionHandlers => {
		const handleClickDeleteOrRestore = async (restore: boolean, payload: FieldValues): Promise<void> => {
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
			create: async (payload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.CREATE_FOLDERS, {
					method: 'POST',
					payload
				});
				showSuccessToast({
					message: t('folder_added_successfully', {name: payload.name})
				});
			},
			update: async (payload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.UPDATE_FOLDERS(id!), {
					method: 'PUT',
					payload
				});
				showSuccessToast({
					message: t('folder_updated_successfully', {name: payload.name})
				});
			},
			delete: async (payload: FieldValues) => {
				await handleClickDeleteOrRestore(false, payload);
			},
			restore: async (payload: FieldValues) => {
				await handleClickDeleteOrRestore(true, payload);
			}
		};
	};
	// FORM SUBMIT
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
	// UI HANDLERS (merged)
	const handleCreateClick = (): void => {
		setSelectedFolder(undefined);
		open();
	};
	const handleClickEdit = (folder: IFolder): void => {
		setSelectedFolder(folder);
		open();
	};
	const handleCloseModal = (): void => {
		close();
		setSelectedFolder(undefined);
	};
	const handleClickDeleteOrRestore = async (folder: IFolder, actionType: 'delete' | 'restore'): Promise<void> => {
		const actions = folderActions({id: folder._id});
		await actions[actionType]({});
		const successKey = actionType === 'restore' ? 'folder_restored_successfully' : 'folder_deleted_successfully';
		showSuccessToast({
			message: t(successKey, folder?.name ? {name: String(folder.name)} : {})
		});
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
		handleClickEdit,
		handleClickDeleteOrRestore
	};
};
