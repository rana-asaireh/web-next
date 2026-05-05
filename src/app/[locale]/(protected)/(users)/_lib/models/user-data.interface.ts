import {IKbListCardItem, ITranslations} from '@bloovo/web-core/ui';
import {UserType} from '@users/_lib/models/user.type';
import {IPermission} from './permissions.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {MantineStyleProps} from '@mantine/core';
import {IGrantedUserRecord} from './granted-users.interface';
import {IEmployerCompanyInfo} from '@users/_lib/models/user-settings.interface';

export interface IUserData {
	_id: string;
	confirmed: boolean;
	login_count: number;
	multi_factor_authentication_enabled: boolean;
	type: UserType;
	first_name: string;
	last_name: string;
	full_name?: string;
	email: string;
	middle_name: string;
	profile_picture: string;
	reset_password_token: string;
	country: string;
	city: string;
	is_internal: boolean;
	accessToken: string;
	refreshToken: string;
	permissions: string[];
	roles: IRole[];
	login_source?: string;
	microsoft_authentication?: {
		access_token?: string;
		refresh_token?: string;
		at: string;
	};
	employer_company?: IEmployerCompanyInfo;
	address_line_1?: string;
}

export interface IJobseekerUserData extends IUserData {
	complete_step: number;
	completed: boolean;
	national_id: string;
	original_registration_form: string;
	registration_form: IRegistrationForm;
	date_of_birth: string;
	driving_license: boolean;
	confirmation_date: string;
	is_user_switched: boolean;
	consent_withdrawal_date?: string;
}
export interface IAdminUserData extends IUserData, Omit<IKbListCardItem, 'type' | 'employer'> {
	phone_number: string;
	full_name: string;
	admin_org_structures: IRole[];
	multi_factor_authentication_enabled: boolean;
	job_title: string;
	is_site_manager: boolean;
	fixed_user: boolean;
	is_delegated: boolean;
	can_receive_applicant: boolean;
	can_request_job: boolean;
	multi_employer_enabled: boolean;
	employer_info: IUserData;
	employer: IUserData;
	delegated_users: IDelegatedUsers[];
	delegatee: IDelegatedUser | null;
	granted_roles: IGrantedUserRecord;
}

export interface IDelegatedUsers {
	_id: string;
	user: IDelegatedUser;
	delegation_from: string;
	not_specified: boolean;
}

export interface IDelegatedUser {
	_id: string;
	type: string;
	full_name: string;
}

export interface IRegistrationForm {
	_id: string;
	name: string;
	dynamic_registration_form: boolean;
}
export interface IRole {
	_id: string;
	name: string;
	icon?: string;
	permissions: IPermission[];
	deleted: boolean;
	fixed: boolean;
	key?: string;
	translations: ITranslations;
	is_super?: boolean;
	hidden: boolean;
	type?: string;
}

export type IUserFullData = IJobseekerUserData | IAdminUserData;
export interface IAgencyUserData {
	parent: IUserFullData;
}
export interface IUserLightData extends Pick<
	IUserData,
	| '_id'
	| 'email'
	| 'first_name'
	| 'last_name'
	| 'full_name'
	| 'profile_picture'
	| 'type'
	| 'accessToken'
	| 'refreshToken'
	| 'login_source'
> {
	completed?: boolean;
	rememberMe?: boolean;
}

export interface IUseBadgesOptions {
	data: IRole[];
}

export interface IUseBadgesReturn {
	showViewDetailsModal: boolean;
	openViewDetails: () => void;
	closeViewDetails: () => void;
	data: IRole[];
	dataToDisplay: IRole[];
	hasMore: boolean;
	getChipTitle: (chipData: IRole) => string;
	handleRedirectToRoleView: (item: IRole) => void;
	isRedirecting: boolean;
}

export interface IBadgesModalProps {
	title: string;
	data: IRole[];
	t: ITranslateFunction;
	isClickable: boolean;
	w?: MantineStyleProps['w'];
}

export interface ICreatedBy extends Pick<
	IUserData,
	'_id' | 'first_name' | 'middle_name' | 'last_name' | 'full_name' | 'type'
> {
	at: string;
}
