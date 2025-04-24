import {ITranslateFunction} from '@/core/models/translation.interface';
import {TypeModal} from '@/core/ui/components/jb-modal/models/modal.type';
import {ITranslations} from '@core/ui/components/models/translation.interface';

export interface IJbListSecondaryCardActions {
	requiredPermissions?: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	item: IJbListCardItem;
	t: ITranslateFunction;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IJbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IJbListCardItem}) => void;
	icon?: React.ReactNode;
}

export interface IJbListCardItem {
	_id: string;
	deleted: boolean;
	name?: string;
	fixed?: boolean;
	translations?: Record<keyof ITranslations, {name: string}>;
}

export interface IUseJbListSecondaryCardActions {
	modalDetail: {
		title: string;
		content: string;
		type: TypeModal;
	};
	isModalOpen: boolean;
	loading: boolean;
	handleDelete: () => void;
	handleRestore: () => void;
	handleModalClose: () => void;
	handleModalDeleteSubmit: () => void;
}
