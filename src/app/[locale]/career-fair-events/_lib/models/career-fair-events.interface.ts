import {IElasticResponse, IKbListCardItem, ITranslatedEntity} from '@bloovo/web-core/ui';
import {IRegistrationForm} from '@users/_lib/models/user-data.interface';
import {Errors} from '@bloovo/web-core/models';

export interface ICareerFairEvents {
	_id: string;
	job_title: string;
	image: string;
	country: ITranslatedEntity;
	city: ITranslatedEntity;
	address: string;
	gender: ITranslatedEntity;
	start_date: Date | string;
	end_date: Date | string;
	active: boolean;
	link?: string;
	deleted?: boolean;
	registration_form?: IRegistrationForm;
	image_link?: string;
}

export interface ICareerFairEventsResponse extends IElasticResponse {
	docs: ICareerFairEvents[];
}

export interface IUseCareerFairEventsCard {
	requiredPermissions: {add: string[]; edit: string[]; deleteRestore: string[]};
	imageSrc: string | undefined;
	careerFairEventsCardSchema: {title: string; value: string}[];
}

export interface IUseCareerFairEventsListFetch {
	careerFairEventsList: ICareerFairEventsResponse | undefined;
	isLoading: boolean;
	error?: Errors | null;
}

export interface IUseCareerFairEventsActions {
	onClickCreateButton: () => void;
	onClickEditButton: (args: {item: IKbListCardItem}) => void;
	onClickDeleteButton: (args: {actionType: string; item: IKbListCardItem}) => Promise<void>;
	isLoading: boolean;
}
