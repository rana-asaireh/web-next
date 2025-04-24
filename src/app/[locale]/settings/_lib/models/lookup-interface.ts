import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbListCardItem} from '@/core/ui/components/jb-list-secondary-card/models/jb-list-secondary-card-interface';
import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';

export interface IDropdownLookups extends IElasticResponse {
	docs: IJbListCardItem[];
}
export interface IDropdownLookupListWrapper {
	searchParams: Record<string, string | string[]>;
	apiLink: string;
	icon?: React.ReactNode;
	requiredPermissions?: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	t: ITranslateFunction;
	onClickAddButton: () => void;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IJbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IJbListCardItem}) => void;
}
