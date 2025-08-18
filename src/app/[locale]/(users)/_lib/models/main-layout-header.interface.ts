import {ITranslations} from '@bloovo/web-core/ui';
import {Role} from './user-data.interface';

export interface ISwitchUserLandingPageButtonSchema {
	onClick: () => void;
	label: string;
}
export interface IHeaderUserInfo {
	userName: string;
	userType?: string;
	isLoading: boolean;
	roles?: {name: string; translations: ITranslations}[] | Role[];
}
