import {
	IAdminAcceptAccessRequestsReturn,
	IRejectAccessRequestStatusPayload
} from '@settings/_lib/models/admin-access-requests.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
/**
 * Custom hook to handle accepting or rejecting admin access requests.
 *
 * @param {Object} params - Hook parameters.
 * @param {(key: string) => string} params.t - Translation function for localizing messages.
 * @param {boolean} params.isAccepted - Determines if the action is a rejection (true) or acceptance (false).
 * @returns {{
 *   loading: boolean,
 *   error: Errors | null,
 *   onSubmit: (payload: IRejectAccessRequestStatusPayload) => Promise<void>
 * }} Hook state and submit handler.
 */

export const useAcceptRejectAccess = ({
	t,
	isAccepted
}: {
	t: (_key: string) => string;
	isAccepted: boolean;
}): IAdminAcceptAccessRequestsReturn => {
	const [loading, setLoading] = useState(false);
	const {error} = useError();

	const onSubmit = async (
		payload: IRejectAccessRequestStatusPayload
	): Promise<void> => {
		setLoading(true);
		try {
			const {_id, status, reason, roles} = payload;
			await kbFetch(`${ADMIN_ACCESS_REQUESTS_API.UPDATE_STATUS(_id)}`, {
				method: 'PUT',
				payload: {status, reason, roles}
			});

			showSuccessToast({
				title: t('access_requests'),
				message: t(
					isAccepted
						? 'admin_access_request_accepted'
						: 'admin_access_request_rejected'
				)
			});
		} finally {
			setLoading(false);
		}
	};

	return {
		onSubmit,
		loading,
		error
	};
};
