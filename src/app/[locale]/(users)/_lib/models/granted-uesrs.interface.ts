export interface IUserDelegationPayload {
	roles: string[];
	delegation_from: string;
	delegation_to?: string;
	not_specified: boolean;
}
