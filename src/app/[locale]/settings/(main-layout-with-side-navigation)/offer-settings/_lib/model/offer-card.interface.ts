import {IKbListCardItem} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IOfferItem extends IKbListCardItem {
	created_at: string;
}

export interface IOfferCard {
	item: IOfferItem;
	requiredPermissions?: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	allowedUserTypes?: string[];
	subTitle?: string;
	t: ITranslateFunction;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickPreviewButton?: () => void;
}
