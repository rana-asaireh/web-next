import {IRejectAccessRequestStatusPayload} from '@settings/_lib/models/admin-access-requests.interface';
import {kbFetch} from '@bloovo/web-core/utils';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';

export const useAcceptRejectAccess = (): {
	loading: boolean;
	error: Errors | null;
	onSubmit: (payload: IRejectAccessRequestStatusPayload) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error} = useError();

	const onSubmit = async (
		payload: IRejectAccessRequestStatusPayload
	): Promise<void> => {
		setLoading(true);
		try {
			const {_id, status, reason, roles} = payload;
			await kbFetch(`${ADMIN_ACCESS_REQUESTS_API.LIST}/${_id}/status`, {
				method: 'PUT',
				payload: {status, reason, roles}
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
