import {ITranslations} from '@bloovo/web-core/ui';
import {UserType} from '@users/_lib/models/user.type';
import {IPermission} from './permissions.interface';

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
	is_internal: boolean;
	accessToken: string;
	refreshToken: string;
	permissions: string[];
	roles: Role[];
	employer_info?: IEmployer;
	employer?: {
		employer_info: Omit<IEmployer, 'employer_company'>;
	};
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
}
export interface IAdminUserData extends IUserData {
	phone_number: string;
	full_name: string;
	admin_org_structures: string[];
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
export interface Role {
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
}

export type IUserFullData = IJobseekerUserData | IAdminUserData;

export interface IUserLightData
	extends Pick<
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
	> {
	completed?: boolean;
	rememberMe?: boolean;
}

export interface IEmployer extends IUserData {
	employer_company: IEmployerCompany;
}
export interface IEmployerCompany {
	_id: string;
	name: string;
	email: string;
	establishment_date: Date;
	type: string;
	classification: string;
	size: string;
	cr_number: string;
	mother_company_country: string;
	mother_company_city: string;
	profile_picture: string;
	cover_picture: string;
	website_url: string;
}
