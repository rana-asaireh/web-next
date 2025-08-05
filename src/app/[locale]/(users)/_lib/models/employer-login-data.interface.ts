import {ITranslations} from '@bloovo/web-core/ui';
import {UserType} from '@users/_lib/models/user.type';

export interface IUserLoginData {
	_id: string;
	complete_step: number;
	completed: boolean;
	login_count: number;
	confirmed: boolean;
	multi_factor_authentication_enabled: boolean;
	type: UserType;
	first_name: string;
	last_name: string;
	full_name?: string;
	email: string;
	national_id: string;
	original_registration_form: string;
	registration_form: IRegistrationForm;
	date_of_birth: string;
	driving_license: boolean;
	middle_name: string;
	profile_picture: string;
	confirmation_date: string;
	is_user_switched: boolean;
	reset_password_token: string;
	country: string;
	multi_employer_enabled: boolean;
	is_internal: boolean;
	accessToken: string;
	refreshToken: string;
	permissions: {key: string}[];
	roles: Role[];
}
export interface IRegistrationForm {
	_id: string;
	name: string;
	dynamic_registration_form: boolean;
}
export interface Role {
	_id: string;
	permissions: {_id: string; name: string}[];
	fixed: boolean;
	name: string;
	key?: string;
	translations?: ITranslations;
}
