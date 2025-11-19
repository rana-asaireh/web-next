import {
	AccessRequestStatusEnum,
	IAdminAcceptAccessRequestsReturn,
	ISubmitAcceptRejectStatus
} from '@settings/_lib/models/admin-access-requests.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
/**
 * Custom hook to handle accepting or rejecting admin access requests.
 *
 * @param {Object} params - Hook parameters.
 * @param {(key: string) => string} params.t - Translation function for localizing messages.
 * @param {boolean} params.isAccepted - Determines if the action is a rejection (true) or acceptance (false).
 * @returns {{
 *   isLoadingChangeStatus: boolean,
 *   error: Errors | null,
 *   onSubmitAcceptRejectStatus: ({
 * 			payload,
 * 			onSuccess
 * 		}:ISubmitAcceptRejectStatus) => Promise<void>
 * }} Hook state and submit handler.
 */

export const useAcceptRejectAccess = ({
	t
}: {
	t: (_key: string) => string;
}): IAdminAcceptAccessRequestsReturn => {
	const [isLoadingChangeStatus, setLoadingChangeStatus] = useState(false);
	const {error, resetErrors, setErrors} = useError();

	const onSubmitAcceptRejectStatus = async ({
		payload,
		onSuccess
	}: ISubmitAcceptRejectStatus): Promise<void> => {
		resetErrors();
		setLoadingChangeStatus(true);
		try {
			const {_id, status, reason, roles} = payload;
			await kbFetch(
				`${ADMIN_ACCESS_REQUESTS_API.UPDATE_STATUS_ACCESS_REQUESTS(_id)}`,
				{
					method: 'PUT',
					payload: {status, reason, roles}
				}
			);
			const isAccepted = status === AccessRequestStatusEnum.ACCEPTED;
			onSuccess();
			showSuccessToast({
				title: t('access_requests'),
				message: t(
					isAccepted
						? 'admin_access_request_accepted'
						: 'admin_access_request_rejected'
				)
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoadingChangeStatus(false);
		}
	};

	return {
		onSubmitAcceptRejectStatus,
		isLoadingChangeStatus,
		error
	};
};
