import {IElasticResponse} from '@bloovo/web-core/ui';
import {InputSchema} from '@bloovo/web-core/ui';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

//Login Activity Interfaces
export interface ISession {
	_id: string;
	ip: string;
	country: string;
	status: 'active' | 'expired';
	is_current: boolean;
	created_at: string;
}

export interface ILoginActivityResponse extends IElasticResponse {
	docs: ISession[];
}

export interface ILoginActivityItemProps {
	session: ISession;
	onLogout: () => void;
	isLast?: boolean;
}

export interface ILoginActivityLogoutModalProps {
	opened: boolean;
	onClose: () => void;
	onSubmit: () => Promise<void>;
	title: string;
	body: string;
	loading: boolean;
}

//MFA verification modal
export interface IMfaVerificationModalProps {
	opened: boolean;
	close: () => void;
	qrCode?: string;
	onVerify: ({code}: {code: string}) => Promise<void>;
	loading: boolean;
	isDisable?: boolean;
}

//password verification modal
export interface IPasswordVerificationModalProps {
	opened: boolean;
	close: () => void;
	title: string;
	body: string;
	hint?: string;
	onSubmit: (password: string) => Promise<void>;
	loading: boolean;
}

//MFA verification modal hook
export interface IUseMfaVerificationModalReturn {
	opened: boolean;
	open: () => void;
	close: () => void;
	qrCode: string | undefined;
	setQrCode: (qrCode: string | undefined) => void;
	isDisable: boolean;
	setIsDisable: (isDisable: boolean) => void;
}

//password verification modal hook
export interface IUsePasswordVerificationModalReturn {
	opened: boolean;
	open: () => void;
	close: () => void;
}

//change-password
export interface IChangePasswordFormPayload {
	currentPassword: string;
	newPassword: string;
	confirmPassword: string;
}

//change-profile-picture
export interface IChangeProfilePicturePayload {
	profile_picture: string;
}

export interface IUserStorageData {
	user?: IUserFullData;
	token: string;
	refresh_token: string;
}

export interface IUseChangeProfilePictureParams {
	t: ITranslateFunction;
}

export interface IUseChangeProfilePictureReturn {
	loading: boolean;
	error: Errors | null;
	changeProfilePictureSchema: InputSchema[];
	handleUpdateProfilePicture: ({fileKey}: {fileKey: string}) => Promise<void>;
	handleRemoveProfilePicture: ({methods}: {methods: UseFormReturn}) => Promise<void>;
}

//update-employer-profile
export interface IEmployerProfileSection {
	title?: string;
	fields: InputSchema[];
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

//change security settings hook
export interface IUseChangeSecuritySettingsParams {
	t: ITranslateFunction;
}

export interface IUseChangeSecuritySettingsReturn {
	loading: boolean;
	error: Errors | null;
	enableMultiFactorAuthentication: () => Promise<IEnableMultiFactorAuthenticationResponse | undefined>;
	disableMultiFactorAuthentication: ({code}: {code: string}) => Promise<void>;
	verifyMultiFactorAuthentication: ({code, token}: {code: string; token: string}) => Promise<void>;
}

export interface IUseChangeSecuritySettingsHandlersReturn {
	loading: boolean;
	error: Errors | null;
	isMfaEnabled: boolean;
	handleEnable: () => Promise<void>;
	handleDisable: () => void;
	handleVerify: ({code}: {code: string}) => Promise<void>;
	mfaModalOpened: boolean;
	closeMfaModal: () => void;
	qrCode: string | undefined;
	isDisableAction: boolean;
}

//Account Settings Tabs
export interface IAccountSettingsTab {
	value: string;
	label: string;
	showCondition: boolean;
	path: string;
}
