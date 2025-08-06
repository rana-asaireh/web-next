import {useState} from 'react';
import {
	IUseResendPasswordReturn,
	IHandleResendPasswordModal
} from '@jobs/_lib/components/card-actions/models/resend-password';
import {IconSend2} from '@tabler/icons-react';
import {resendPassword} from '@auth/_lib/utils/resend-password';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {IKbCardActionButton} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const useResendPassword = ({
	t
}: {
	t: ITranslateFunction;
}): IUseResendPasswordReturn => {
	const [loadingResendPasswordModal, setLoadingResendPasswordModal] =
		useState(false);
	const {error, setErrors, resetErrors} = useError();
	const [isResendPasswordModalOpened, setResendPasswordModal] =
		useState(false);
	const resendActivationCardActionButtonProps: IKbCardActionButton = {
		color: LAYOUT_COLORS.HEADING,
		icon: IconSend2,
		allowedUserTypes: [USER_TYPE?.JOBSEEKER],
		tooltipTitle: t('resend_activation'),
		onClick: () => setResendPasswordModal(true)
	};

	const handleResendPasswordModal = async ({
		t,
		jobPostId,
		jobseekerId
	}: IHandleResendPasswordModal): Promise<void> => {
		resetErrors();
		setLoadingResendPasswordModal(true);
		resendPassword({
			payload: {
				jobPost: jobPostId,
				jobseeker: jobseekerId
			}
		})
			.then(() => {
				showSuccessToast({
					title: t('resend_activation_success'),
					message: t('resend_activation_success_message')
				});
				setResendPasswordModal(false);
			})
			.catch((error) => {
				setErrors(error as Errors);
			})
			.finally(() => {
				setLoadingResendPasswordModal(false);
			});
	};

	const handleResetResendPasswordModal = (opened: boolean) => {
		setResendPasswordModal(opened);
		if (!opened) {
			resetErrors();
		}
	};

	return {
		resendActivationCardActionButtonProps,
		loadingResendPasswordModal,
		error,
		isResendPasswordModalOpened,
		setResendPasswordModal: handleResetResendPasswordModal,
		handleResendPasswordModal
	};
};

export default useResendPassword;
