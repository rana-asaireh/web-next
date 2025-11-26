import {IRole} from './user-data.interface';

export interface IUserDelegationPayload {
	roles: string[];
	delegation_from: string;
	delegation_to?: string;
	not_specified: boolean;
}

export interface IGrantedUsersBadgesListProps {
	title: string;
	data?: IRole[];
	modalTitle?: string;
	noDataAvailableMessage?: string;
	isClickable?: boolean;
}
