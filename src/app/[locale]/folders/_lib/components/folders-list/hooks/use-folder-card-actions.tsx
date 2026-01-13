'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FOLDER_ROUTES} from '@folders/_lib/constants/routes.constants';
import {IFolder} from '@folders/_lib/models/folders-list.interface';
import {useFolderActions} from '@/app/[locale]/folders/_lib/components/folders-list/hooks/use-folder-actions';

export const useFolderCardActions = ({
	folder
}: {
	folder: IFolder;
}): {
	handleClickEdit: () => void;
	handleClickDeleteOrRestore: (actionType: 'delete' | 'restore') => Promise<void>;
	handleOpenFolder: () => void;
	modalState: {isOpen: boolean; folder?: IFolder};
	handleCloseModal: () => void;
} => {
	const router = useRouter();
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

		await revalidateByBaseApiKeys({
			keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
			revalidate: true
		});

		const successMessageKey =
			actionType === 'restore' ? 'folder_restored_successfully' : 'folder_deleted_successfully';
		showSuccessToast({
			message: t(successMessageKey, folder?.name ? {name: String(folder.name)} : {})
		});
	};

	const handleOpenFolder = (): void => {
		router.push(FOLDER_ROUTES.FOLDER_DETAILS_ANGULAR(folder._id, 'active_complete'));
	};

	return {
		handleClickEdit,
		handleClickDeleteOrRestore,
		handleOpenFolder,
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
