'use client';

import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {mutate} from 'swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const useUpdateEmployerProfile = ({
	t,
	userFullData
}: {
	t: ITranslateFunction;
	userFullData?: IUserFullData;
}): {
	loading: boolean;
	error: Errors | null;
	handleUpdateProfile: (data: Record<string, unknown>) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const handleUpdateProfile = async (data: Record<string, unknown>): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			const employerId = userFullData?._id;
			if (!employerId) throw new Error('Employer ID not found');
			await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_EMPLOYER_PROFILE({employerId}), {
				method: 'PUT',
				payload: {
					step: 2,
					...data
				}
			});
			await mutate(CURRENT_USER_APIS.ME);
			showSuccessToast({
				title: t('employer_profile_updated_successfully'),
				message: '',
				t
			});
			setLoading(false);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		handleUpdateProfile
	};
};
