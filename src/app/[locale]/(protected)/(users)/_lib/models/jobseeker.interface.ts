import {ITranslation} from '@bloovo/web-core/models';

export interface IJobSeekerDataHubDocument {
	order: number;
	translations: ITranslation;
	name: string;
	type: string; // e.g., 'LevelCode'
	deleted: boolean;
	_id: string;
}
