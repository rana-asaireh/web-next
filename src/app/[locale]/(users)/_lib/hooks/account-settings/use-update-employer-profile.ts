'use client';

import {useTransition} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IUpdateEmployerProfilePayload} from '@users/_lib/models/account-settings.interface';

export const useUpdateEmployerProfile = ({
	t,
	userFullData
}: {
	t: ITranslateFunction;
	userFullData: IUserFullData;
}): {
	loading: boolean;
	error: Errors | null;
	handleUpdateProfile: (data: IUpdateEmployerProfilePayload) => Promise<void>;
} => {
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const handleUpdateProfile = async (data: IUpdateEmployerProfilePayload): Promise<void> => {
		resetErrors();

		await new Promise<void>((resolve, reject) => {
			startTransition(() => {
				(async () => {
					try {
						const employerId = userFullData._id;
						await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_EMPLOYER_PROFILE({employerId}), {
							method: 'PUT',
							payload: {
								step: 2,
								...data
							}
						});
						await revalidateByBaseApiKeys({
							keysToRevalidate: [CURRENT_USER_APIS.ME]
						});
						showSuccessToast({
							message: t('employer_profile_updated_successfully')
						});
						resolve();
					} catch (error) {
						setErrors(error as Errors);
						reject(error as Error);
					}
				})();
			});
		});
	};

	return {
		loading: isPending,
		error,
		handleUpdateProfile
	};
};
