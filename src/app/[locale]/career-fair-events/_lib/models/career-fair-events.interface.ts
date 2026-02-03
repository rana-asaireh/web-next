import {IElasticResponse, ITranslatedEntity} from '@bloovo/web-core/ui';
import {IRegistrationForm} from '@users/_lib/models/user-data.interface';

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
