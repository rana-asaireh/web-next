import {ITranslations} from '@/core/ui/components/models/translation.interface';

export interface IPaginatedResponse {
	_id: string;
	job_post_enabled: boolean;
	job_seeker_enabled: boolean;
	name: string;
	order: number;
	translations: ITranslations;
}
