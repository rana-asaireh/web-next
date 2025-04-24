import {IJbListCardItem} from '@/core/ui/components/jb-list-secondary-card/models/jb-list-secondary-card-interface';
import {useState, useCallback} from 'react';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {TypeModal} from '@/core/ui/components/jb-modal/models/modal.type';
import {IUseJbListSecondaryCardActions} from '../models/jb-list-secondary-card-interface';

const useJbListSecondaryCardActions = ({
	item,
	t,
	onClickDeleteButton
}: {
	item: IJbListCardItem;
	t: ITranslateFunction;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IJbListCardItem;
	}) => Promise<void>;
}): IUseJbListSecondaryCardActions => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [actionType, setActionType] = useState<'delete' | 'restore' | null>(
		null
	);
	const [loading, setLoading] = useState(false);

	const modalDetail =
		actionType == 'delete'
			? {
				title: t('delete_title'),
				content: t('delete_content'),
				type: 'danger' as TypeModal
			}
			: {
				title: t('restore_title'),
				content: t('restore_content'),
				type: 'submit' as TypeModal
			};

	const handleModalClose = useCallback(() => {
		setIsModalOpen(false);
	}, []);

	const handleRestore = useCallback(() => {
		setActionType('restore');
		setIsModalOpen(true);
	}, []);

	const handleDelete = useCallback(() => {
		setActionType('delete');
		setIsModalOpen(true);
	}, []);

	const handleModalDeleteSubmit = async (): Promise<void> => {
		setLoading(true);
		if (actionType) await onClickDeleteButton({actionType, item});
		handleModalClose();
		setLoading(false);
	};

	return {
		modalDetail,
		loading,
		isModalOpen,
		handleDelete,
		handleRestore,
		handleModalClose,
		handleModalDeleteSubmit
	};
};

export default useJbListSecondaryCardActions;
