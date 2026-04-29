import {IElasticResponse, InputSchema} from '@bloovo/web-core/ui';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';

export interface ISession {
	_id: string;
	ip: string;
	country: IBaseLookup;
	status: 'active' | 'expired' | 'force_logout';
	is_current: boolean;
	created_at: string;
}

export interface ILoginActivityResponse extends IElasticResponse {
	docs: ISession[];
}

export interface ILoginActivityLogoutModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: () => Promise<void>;
	title: string;
	body: string;
	isPending: boolean;
}

export interface ILoginActivityItemProps {
	session: ISession;
}

export interface IUseLogoutReturn {
	isPending: boolean;
	error: Errors | null;
	openModal: () => void;
	closeModal: () => void;
	handleLogout: (sessionId?: string) => Promise<void>;
	isOpenLogoutModal: boolean;
}

export interface IUseIntegrationSettingsReturn {
	loading: boolean;
	microsoftAuth: {access_token?: string; refresh_token?: string; at: string} | undefined;
	redirectToMicrosoftLogin: () => void;
	revokeMicrosoftAuth: () => Promise<void>;
}

export type MicrosoftAuthAction = 'LOGIN' | 'LOGOUT';

export interface IMicrosoftWebsiteSettingsForOAuth {
	microsoft_settings?: {
		required_fields?: {
			client_id?: string;
			scope?: string;
		};
	};
}

export interface IMfaVerificationFormValues {
	code: string;
}

export interface IMfaVerificationModalProps {
	opened: boolean;
	close: () => void;
	qrCode?: string;
	onVerify: ({code, close}: {code: string; close: () => void}) => Promise<void>;
}

export interface IPasswordVerificationModalProps {
	opened: boolean;
	close: () => void;
	title: string;
	body: string;
	hint?: string;
	onSubmit: (password: string) => Promise<void>;
}

export interface IUseMfaVerificationModalParams {
	t: ITranslateFunction;
	userFullData: {_id: string; multi_factor_authentication_enabled?: boolean} | null | undefined;
}

export interface IUseMfaVerificationModalReturn {
	handleEnable: () => Promise<void>;
	handleDisable: () => void;
	isPending: boolean;
	isPendingEnable: boolean;
	isMfaEnabled: boolean;
	isMFAModalOpened: boolean;
	qrCode: string | undefined;
	handleClose: () => void;
	handleVerify: ({code, close}: {code: string; close: () => void}) => Promise<void>;
}

export interface IChangePasswordFormPayload {
	old_password: string;
	password: string;
	confirmation_password: string;
}

export interface IUseChangeProfilePictureParams {
	onFileUploadEnd: ({key}: {key: string}) => void;
}

export interface IUseChangeProfilePictureReturn {
	error: Errors | null;
	methods: UseFormReturn<FieldValues>;
	handleFileUploadEnd: ({key}: {key: string}) => void;
	handleFileDeleted: ({fileId}: {fileId: string}) => void;
}

export interface ICommonEmployerCompanyInfo {
	cover_picture?: string;
	cr_number: string;
	establishment_date: string;
	mother_company_city?: string;
	mother_company_country?: string;
	profile_picture?: string;
	website_url?: string;
}

export interface IEmployerCompanyInfo extends ICommonEmployerCompanyInfo {
	name: string;
	city: string;
	classification: string;
	country: string;
	email: string;
	sector: string;
	size: string;
	type: string;
}

export interface IEmployerInfo {
	employer_company?: IEmployerCompanyInfo;
	p_o_box?: string;
	address_line_1: string;
	address_line_2?: string;
}

export interface IAdminData {
	first_name: string;
	last_name: string;
	phone_number: string;
	email: string;
}

export interface IUpdateEmployerProfileFormData
	extends IEmployerInfo, Omit<IEmployerCompanyInfo, 'establishment_date'>, IAdminData {
	establishment_date?: Date | null;
	login_email: string;
}

export interface IUpdateEmployerProfilePayloadBackend extends IEmployerInfo, ICommonEmployerCompanyInfo, IAdminData {
	step: number;
	company_name: string;
	company_country: string;
	company_city: string;
	company_sector: string;
	company_type: string;
	company_classification: string;
	company_size: string;
	company_email: string;
}

export interface IEmployerProfileSection {
	title?: string;
	fields: InputSchema[];
}

export interface IUseUpdateEmployerProfileReturn {
	loading: boolean;
	error: Errors | null;
	methods: UseFormReturn<IUpdateEmployerProfileFormData>;
	handleUpdateProfile: (data: IUpdateEmployerProfileFormData) => Promise<void>;
	t: ReturnType<typeof useTranslations<'user_settings'>>;
}

export interface IEnableMultiFactorAuthenticationResponse {
	qr_code?: string;
}

export interface IUserSettingsTab extends INavItem {
	value: string;
}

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
