import {IElasticResponse} from '@bloovo/web-core/ui';
import {InputSchema} from '@bloovo/web-core/ui';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {FieldValues, UseFormReturn} from 'react-hook-form';
import {IUserFullData, IUserData} from '@users/_lib/models/user-data.interface';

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

//change-password
export interface IChangePasswordFormPayload {
	currentPassword: string;
	newPassword: string;
	confirmPassword: string;
}

//change-profile-picture
export interface IUserStorageData {
	user?: IUserFullData;
	token: string;
	refresh_token: string;
}

export interface IUseChangeProfilePictureParams {
	t: ITranslateFunction;
	userFullData: IUserFullData | null | undefined;
	isUploading: boolean;
}

export interface IUseChangeProfilePictureReturn {
	loading: boolean;
	loadingRemove: boolean;
	error: Errors | null;
	changeProfilePictureSchema: InputSchema[];
	methods: UseFormReturn<FieldValues>;
	handleUpdateProfilePicture: ({fileKey}: {fileKey: string}) => Promise<void>;
	handleRemoveProfilePicture: () => Promise<void>;
	handleFileDeleted: (_data: {fileId: string}) => Promise<void>;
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
	company_country: string | null;
	company_city: string | null;
	company_sector: string | null;
	establishment_date: Date | null;
	company_type: string | null;
	company_classification: string | null;
	company_size: string | null;
	cr_number: string;
	website_url: string;
	mother_company_country: string | null;
	mother_company_city: string | null;
	first_name: string;
	last_name: string;
	phone_number: string;
	address_line_1: string;
	address_line_2: string;
	p_o_box: string;
	company_email: string;
	email: string;
	profile_picture: string;
	cover_picture: string;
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
