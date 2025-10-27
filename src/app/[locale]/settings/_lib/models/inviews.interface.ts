import {
	IElasticResponse,
	IKbListCardItem,
	ITranslations
} from '@bloovo/web-core/ui';

export interface IInviewsTargetProfiles extends IElasticResponse {
	docs: IInviewsTargetProfile[];
}

export interface ITargetProfileBaseEntity extends IKbListCardItem {
	_id: string;
	created_by: ICreatedBy;
	updated_by: ICreatedBy;
	created_at: string;
	updated_at: string;
}

/** Target Profile Type definition */
export interface ITargetProfileType extends ITargetProfileBaseEntity {
	key: string;
	name: string;
	items: string[];
	translations: ITranslations;
	preferences: IPreferences;
}

/** Inviews Target Profile definition */
export interface IInviewsTargetProfile extends ITargetProfileBaseEntity {
	name: string;
	target_profile_type: ITargetProfileType;
	items: ITargetProfileItems;
	is_ai_technical: boolean;
	deleted: boolean;
}

export interface IPreferences {
	test_pass_percentage: boolean;
	weight: boolean;
}

export interface ITargetProfileItems {
	agreeableness: ITargetProfileItemValue;
	conscientiousness: ITargetProfileItemValue;
	extroversion: ITargetProfileItemValue;
	neuroticism: ITargetProfileItemValue;
	openness: ITargetProfileItemValue;
}

export interface ITargetProfileItemValue {
	value: number;
}

export interface ICreatedBy {
	_id: string;
	type: string;
	first_name: string;
	middle_name: string;
	last_name: string;
	full_name: string;
	at: string;
}

export interface IUseInviewsTargetProfileReturn {
	isLoading: boolean;
	targetProfiles: IInviewsTargetProfile[];
	data?: IInviewsTargetProfiles;
	apiUrl: string;
	onClickAddButton: () => void;
	onClickEditButton: ({item}: {item: IKbListCardItem}) => void;
	onClickDeleteButton: ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => Promise<void>;
}
