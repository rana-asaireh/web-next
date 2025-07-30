import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbCardActionButton} from '@bloovo/web-core/ui';

export interface IUseResendPasswordReturn {
	loadingResendPasswordModal: boolean;
	error: Error | null;
	setResendPasswordModal: (opened: boolean) => void;
	isResendPasswordModalOpened: boolean;
	handleResendPasswordModal: ({
		jobPostId,
		jobseekerId,
		t
	}: IHandleResendPasswordModal) => Promise<void>;
	resendActivationCardActionButtonProps: IKbCardActionButton;
}

export interface IHandleResendPasswordModal {
	jobseekerId: string;
	jobPostId: string;
	t: ITranslateFunction;
}
