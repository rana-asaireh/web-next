import {IElasticResponse} from '@bloovo/web-core/ui';
import {InputSchema} from '@bloovo/web-core/ui';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';

//Login Activity Interfaces
export interface ISession {
	_id: string;
	ip: string;
	country: IBaseLookup;
	status: 'active' | 'expired';
	is_current: boolean;
	created_at: string;
}

export interface ILoginActivityResponse extends IElasticResponse {
	docs: ISession[];
}

export interface ILoginActivityItemProps extends IUseLogoutParams {
	session: ISession;
}

export interface ILoginActivityLogoutModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: () => Promise<void>;
	title: string;
	body: string;
	loading: boolean;
}

//Logout Hooks
export interface IUseLogoutParams {
	revalidateUrl: string;
}

//Logout Hooks Return
export interface IUseLogoutReturn {
	loading: boolean;
	error: Errors | null;
	openModal: () => void;
	closeModal: () => void;
	handleLogout: (sessionId?: string) => Promise<void>;
	isOpenLogoutModal: boolean;
}

//Integration Settings Hook
export interface IUseIntegrationSettingsReturn {
	loading: boolean;
	redirectToMicrosoftLogin: () => void;
	revokeMicrosoftAuth: () => Promise<void>;
}

//MFA verification modal
export interface IMfaVerificationFormValues {
	code: string;
}

export interface IMfaVerificationModalProps {
	opened: boolean;
	close: () => void;
	qrCode?: string;
	onVerify: ({code}: {code: string}) => Promise<void>;
}

//password verification modal
export interface IPasswordVerificationModalProps {
	opened: boolean;
	close: () => void;
	title: string;
	body: string;
	hint?: string;
	onSubmit: (password: string) => Promise<void>;
}

//MFA verification modal hook
export interface IUseMfaVerificationModalParams {
	t: ITranslateFunction;
	userFullData: {_id: string; multi_factor_authentication_enabled?: boolean} | null | undefined;
}

export interface IUseMfaVerificationModalReturn {
	handleEnable: () => Promise<void>;
	handleDisable: () => void;
	loading: boolean;
	error: Errors | null;
	isMfaEnabled: boolean;
	opened: boolean;
	qrCode: string | undefined;
	handleClose: () => void;
	handleVerify: ({code}: {code: string}) => Promise<void>;
}

//change-password
export interface IChangePasswordFormPayload {
	old_password: string;
	password: string;
	confirmation_password: string;
}

//change-profile-picture
export interface IUseChangeProfilePictureReturn {
	error: Errors | null;
	methods: UseFormReturn<FieldValues>;
	handleFileUploadEnd: ({key}: {key: string}) => void;
	handleFileDeleted: ({fileId}: {fileId: string}) => void;
}

//update-employer-profile
export interface IEmployerCompany {
	name?: string;
	email?: string;
	country?: {_id: string} | string;
	city?: {_id: string} | string;
	sector?: {_id: string} | string;
	type?: {_id: string} | string;
	classification?: {_id: string} | string;
	size?: {_id: string} | string;
	cr_number?: string;
	website_url?: string;
	establishment_date?: string | Date;
	profile_picture?: string;
	cover_picture?: string;
	mother_company_location?: {
		mother_company_country?: {_id: string} | string;
		mother_company_city?: {_id: string} | string;
	};
	mother_company_country?: {_id: string} | string;
	mother_company_city?: {_id: string} | string;
}

export interface IEmployerInfo extends Partial<IUserData> {
	employer_company?: IEmployerCompany;
	company_country?: {_id: string} | string;
	company_city?: {_id: string} | string;
	company_sector?: {_id: string} | string;
	company_type?: {_id: string} | string;
	company_classification?: {_id: string} | string;
	company_size?: {_id: string} | string;
	cr_number?: string;
	website_url?: string;
	establishment_date?: string | Date;
	company_email?: string;
	profile_picture?: string;
	cover_picture?: string;
	address_line_1?: string;
	address_line_2?: string;
	p_o_box?: string;
	mother_company_location?: {
		mother_company_country?: {_id: string} | string;
		mother_company_city?: {_id: string} | string;
	};
}

export interface IEmployerProfileSection {
	title?: string;
	fields: InputSchema[];
}

export interface IUpdateEmployerProfileFormValues {
	company_name: string;
	company_country: string | {_id: string} | null;
	company_city: string | {_id: string} | null;
	company_sector: string | {_id: string} | null;
	establishment_date: Date | null;
	company_type: string | {_id: string} | null;
	company_classification: string | {_id: string} | null;
	company_size: string | {_id: string} | null;
	cr_number: string;
	website_url?: string;
	mother_company_country?: string | {_id: string} | null;
	mother_company_city?: string | {_id: string} | null;
	first_name: string;
	last_name: string;
	phone_number: string;
	address_line_1: string;
	address_line_2?: string;
	p_o_box?: string;
	company_email: string;
	email: string;
	profile_picture?: string;
	cover_picture?: string;
}

export interface IUpdateEmployerProfilePayload {
	company_name: string;
	company_country: string;
	company_city: string;
	company_sector: string;
	establishment_date: string;
	company_type: string;
	company_classification: string;
	company_size: string;
	cr_number: string;
	website_url?: string;
	mother_company_country?: string;
	mother_company_city?: string;
	mother_company_location?: {
		mother_company_country?: string | null;
		mother_company_city?: string | null;
	};
	first_name: string;
	last_name: string;
	phone_number: string;
	address_line_1: string;
	address_line_2?: string;
	p_o_box?: string;
	company_email: string;
	email: string;
	profile_picture?: string;
	cover_picture?: string;
}

//enable multi-factor authentication response
export interface IEnableMultiFactorAuthenticationResponse {
	qr_code?: string;
}

//Account Settings Tabs
export interface IAccountSettingsTab extends INavItem {
	value: string;
}

//Withdraw Consent Section
export interface IWithdrawConsentFormValues {
	withdrawConsent: boolean;
}

export interface IUseWithdrawConsentSectionReturn {
	methods: UseFormReturn<IWithdrawConsentFormValues>;
	withdrawConsentSchema: InputSchema[];
	withdrawConsentModalOpened: boolean;
	handleInputChange: ({inputName}: {inputName: string}) => void;
	handleCloseModal: () => void;
	handleWithdrawConsentSubmit: (password: string) => Promise<void>;
	isConsentWithdrawn: boolean | undefined;
}
