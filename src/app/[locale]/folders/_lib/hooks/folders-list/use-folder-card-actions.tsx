'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {IFolder} from '@folders/_lib/models/folder.interface';
import {useFolderActions} from '@folders/_lib/hooks/folders-list/use-folder-actions';

export const useFolderCardActions = ({
	folder
}: {
	folder: IFolder;
}): {
	handleClickEdit: () => void;
	handleClickDeleteOrRestore: (actionType: 'delete' | 'restore') => Promise<void>;
	modalState: {isOpen: boolean; folder?: IFolder};
	handleCloseModal: () => void;
} => {
	const t = useTranslations('folders');
	const {folderActions} = useFolderActions();
	const [modalState, setModalState] = useState<{
		isOpen: boolean;
		folder?: IFolder;
	}>({isOpen: false});
	const handleClickEdit = (): void => {
		setModalState({isOpen: true, folder});
	};
	const handleCloseModal = (): void => {
		setModalState({isOpen: false});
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
		modalState,
		handleCloseModal
	};
};

export const useFolderCreateActions = (): {
	handleCreateClick: () => void;
	modalState: {isOpen: boolean; folder?: IFolder};
	handleCloseModal: () => void;
} => {
	const [modalState, setModalState] = useState<{
		isOpen: boolean;
		folder?: IFolder;
	}>({isOpen: false});
	const handleCreateClick = (): void => {
		setModalState({isOpen: true, folder: undefined});
	};
	const handleCloseModal = (): void => {
		setModalState({isOpen: false});
	};

	return {
		handleCreateClick,
		modalState,
		handleCloseModal
	};
};
