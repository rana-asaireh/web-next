'use client';

import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {IFolder} from '@folders/_lib/models/folders-list.interface';

export const useFolderCardActions = (): {
	handleDeleteOrRestore: (args: {item: IFolder; actionType: 'delete' | 'restore'}) => Promise<void>;
} => {
	const t = useTranslations('folders');

	const handleDeleteOrRestore = async ({
		item,
		actionType
	}: {
		item: IFolder;
		actionType: 'delete' | 'restore';
	}): Promise<void> => {
		const isRestore = actionType === 'restore';
		await kbFetch(FOLDERS_APIS.DELETE_FOLDERS(item._id, isRestore), {
			method: 'DELETE'
		});

		await revalidateByBaseApiKeys({
			keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS],
			revalidate: true
		});

		const successMessageKey = isRestore ? 'folder_restored_successfully' : 'folder_deleted_successfully';
		showSuccessToast({
			message: t(successMessageKey, item?.name ? {name: String(item.name)} : {})
		});
	};

	return {
		handleDeleteOrRestore
	};
};
