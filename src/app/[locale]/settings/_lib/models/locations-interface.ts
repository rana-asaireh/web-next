import {Errors} from '@/core/models/error.class';
import {ITranslations} from '@core/ui/components/models/translation.interface';
import {IElasticResponse} from '@core/ui/components/models/elastic-search.interface';
import {FieldValues} from 'react-hook-form';

export interface ILocations extends IElasticResponse {
	docs: ILocation[];
}

export interface ILocation {
	_id: string;
	deleted: boolean;
	translations: Record<keyof ITranslations, {name: string}>;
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
