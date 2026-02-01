import {TypeModal} from '@bloovo/web-core/ui';
import {InputSchema} from '@bloovo/web-core/ui';

//Login Activity Interfaces
export interface ISession {
	_id: string;
	ip: string;
	country: string;
	status: 'active' | 'expired';
	is_current: boolean;
	created_at: string;
}

export interface ILoginActivityResponse {
	docs: ISession[];
	totalDocs: number;
	limit: number;
	page: number;
	totalPages: number;
}

export interface ILoginActivityItemProps {
	session: ISession;
	showBorder?: boolean;
	onLogout: () => void;
}

//MFA verification modal
export interface IMfaVerificationModalProps {
	opened: boolean;
	setOpened: (opened: boolean) => void;
	qrCode?: string;
	onVerify: ({code}: {code: string}) => Promise<void>;
	loading: boolean;
	isDisable?: boolean;
}

//password verification modal
export interface IPasswordVerificationModalProps {
	opened: boolean;
	setOpened: (opened: boolean) => void;
	title: string;
	body: string;
	hint?: string;
	onSubmit: (password: string) => Promise<void>;
	loading: boolean;
	type?: TypeModal;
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

//update-employer-profile
export interface IEmployerProfileSection {
	title?: string;
	fields: InputSchema[];
}
