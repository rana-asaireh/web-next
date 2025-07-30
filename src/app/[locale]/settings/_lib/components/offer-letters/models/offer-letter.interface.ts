import {IElasticResponse} from '@bloovo/web-core/ui';

export interface IOfferLetters extends IElasticResponse {
	docs: IOfferLetter[];
}

export interface IOfferLetter {
	_id: string;
	content: string;
	createdAt: string;
	name: string;
	deleted: boolean;
	fixed?: boolean;
}

export interface IOfferLetterPayload {
	name: string;
	content: string;
}
