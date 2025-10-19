import {IPaginationResponse} from '@/app/[locale]/(core-adapter)/_lib/model/general';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {LOOKUP_LINKS} from '../constants/api';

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

export type LookupType = 'job_seeker' | 'job_post';
export interface ILookUpItem {
	_id: string;
	job_post: string;
	job_post_enabled: boolean;
	job_seeker: string;
	job_seeker_enabled: boolean;
	translations: ILookupTranslations;
}

export interface ILookupTranslations {
	[lang: string]: {
		job_post: string;
		job_seeker: string;
	};
}

export interface ILookupPayload extends IPaginationResponse {
	docs: ILookUpItem[];
}

export type LookupKey = keyof typeof LOOKUP_LINKS;
