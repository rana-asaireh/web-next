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
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors} = useError();
	const folderActions = ({id, message}: {id?: string; message?: string}): FormActionHandlers => {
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
				if (message) {
					showSuccessToast({
						message
					});
				}
			},
			update: async (actionPayload: FieldValues) => {
				await kbFetch(FOLDERS_APIS.UPDATE_FOLDERS(id!), {
					method: 'PUT',
					payload: actionPayload
				});
				if (message) {
					showSuccessToast({
						message
					});
				}
			},
			delete: async ({...payload}: FieldValues) => {
				await handleDeleteOrRestore(false, payload);
			},
			restore: async ({...payload}: FieldValues) => {
				await handleDeleteOrRestore(true, payload);
			}
		};
	};
	const submitFolder = async ({
		actionType,
		payload,
		message,
		closeModal,
		resetForm,
		folder: _folder
	}: ISubmitFolderArgs): Promise<void> => {
		if (isLoading) {
			return;
		}
		setIsLoading(true);
		try {
			const actions = folderActions({id: payload._id, message});
			await actions[actionType](payload);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
				revalidate: true
			});
			if (resetForm) {
				resetForm();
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
		submitFolder,
		folderActions
	};
};

export const useFolderCardActions = ({
	folder
}: {
	folder: IFolder;
}): {
	handleClickEdit: () => void;
	handleClickDeleteOrRestore: (actionType: 'delete' | 'restore') => Promise<void>;
	isOpen: boolean;
	selectedFolder: IFolder | undefined;
	handleCloseModal: () => void;
} => {
	const t = useTranslations('folders');
	const {folderActions} = useFolderActions();
	const [opened, {open, close}] = useDisclosure(false);
	const [selectedFolder, setSelectedFolder] = useState<IFolder | undefined>(undefined);
	const handleClickEdit = (): void => {
		setSelectedFolder(folder);
		open();
	};
	const handleCloseModal = (): void => {
		close();
		setSelectedFolder(undefined);
	};
	const handleClickDeleteOrRestore = async (actionType: 'delete' | 'restore'): Promise<void> => {
		const actions = folderActions({id: folder._id});
		await actions[actionType]({});
		const successMessageKey =
			actionType === 'restore' ? 'folder_restored_successfully' : 'folder_deleted_successfully';
		showSuccessToast({
			message: t(successMessageKey, folder?.name ? {name: String(folder.name)} : {})
		});
	};

	return {
		handleClickEdit,
		handleClickDeleteOrRestore,
		isOpen: opened,
		selectedFolder,
		handleCloseModal
	};
};

export const useFolderCreateActions = (): {
	handleCreateClick: () => void;
	isOpen: boolean;
	selectedFolder: IFolder | undefined;
	handleCloseModal: () => void;
} => {
	const [opened, {open, close}] = useDisclosure(false);
	const [selectedFolder, setSelectedFolder] = useState<IFolder | undefined>(undefined);
	const handleCreateClick = (): void => {
		setSelectedFolder(undefined);
		open();
	};
	const handleCloseModal = (): void => {
		close();
		setSelectedFolder(undefined);
	};

	return {
		handleCreateClick,
		isOpen: opened,
		selectedFolder,
		handleCloseModal
	};
};
