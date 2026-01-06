import {ITranslation} from '@bloovo/web-core/models';

export interface IDataHubDocument {
	order: number;
	translations: ITranslation;
	name: string;
	type: string; // e.g., 'LevelCode'
	deleted: boolean;
}
