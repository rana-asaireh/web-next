import {ITranslateFunction, ITranslation} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';

export interface IDropdownLookups extends IElasticResponse {
	docs: IKbListCardItem[];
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
		item: IKbListCardItem;
	}) => Promise<void>;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
}

export interface IBaseLookup {
	_id: string;
	job_post: string;
	job_post_enabled: boolean;
	job_seeker: string;
	job_seeker_enabled: boolean;
	translations: ITranslation;
	deleted?: boolean;
	order?: number;
	type: string;
}

export type LookupsType = 'job_post' | 'job_seeker' | 'employer';

export interface ILookupPayload<T = IBaseLookup> extends IElasticResponse {
	docs: T[];
}
