import {Errors} from '@bloovo/web-core/models';
import {IElasticResponse, IKbListCardItem} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface ILocations extends IElasticResponse {
	docs: ILocation[];
}

export interface ILocation extends IKbListCardItem {
	type: string;
	mapLocation: string;
}

export interface IUseLocationItemForm {
	loading: boolean;
	error: Errors | null;
	addLocationItem: ({
		fieldData,
		closeLocationModal
	}: {
		fieldData: FieldValues;
		closeLocationModal?: () => void;
	}) => Promise<void>;
	editLocationItem: ({
		locationId,
		fieldData,
		closeLocationModal
	}: {
		locationId: string;
		fieldData: FieldValues;
		closeLocationModal?: () => void;
	}) => Promise<void>;
	deleteLocationItem: ({
		locationId,
		restore
	}: {
		locationId: string;
		restore?: boolean;
	}) => Promise<void>;
}
