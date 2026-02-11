'use client';

import {useTransition} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, getLocalStorage, getSessionStorage} from '@bloovo/web-core/utils';
import {mutate} from 'swr';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {getChangeProfilePictureSchema} from '@users/_lib/utils/account-settings/change-profile-picture-schema';
import {
	IUserStorageData,
	IUseChangeProfilePictureParams,
	IUseChangeProfilePictureReturn
} from '@users/_lib/models/account-settings.interface';

const updateUserDataInStorage = (fileKey: string): void => {
	const localUser = getLocalStorage({name: 'user'});
	const sessionUser = getSessionStorage({name: 'user'});
	const storedUser = (localUser || sessionUser) as IUserStorageData | null;
	const rememberMe = !!localUser;

	if (storedUser && storedUser.user) {
		const updatedUserData = {
			...storedUser.user,
			profile_picture: fileKey
		};
		const updatedStoredUser = {
			...storedUser,
			user: updatedUserData
		};
		setUserDataStorage({
			user: updatedStoredUser,
			remember: rememberMe
		});

		(async () => {
			try {
				// Read existing CURRENT_USER cookie from the cookie API
				const cookieResponse = await kbFetch(
					CURRENT_USER_APIS.CURRENT_USER_COOKIE_DATA,
					{},
					process.env.NEXT_PUBLIC_FRONTEND_ENV
				);
				const existingCookie =
					(cookieResponse as {data?: unknown})?.data ?? (cookieResponse as Record<string, unknown> | null);
				const updatedCookie = {
					...(existingCookie || {}),
					profile_picture: updatedUserData.profile_picture
				};

				await kbFetch(
					'/next-api/cookie',
					{
						method: 'POST',
						payload: {
							cookieName: 'CURRENT_USER',
							cookieValue: JSON.stringify(updatedCookie)
						}
					},
					process.env.NEXT_PUBLIC_FRONTEND_ENV
				);
			} catch {
				// Ignore cookie sync errors; they shouldn't block UI
			}
		})();
	}
};

export const useChangeProfilePicture = ({t}: IUseChangeProfilePictureParams): IUseChangeProfilePictureReturn => {
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const changeProfilePictureSchema = getChangeProfilePictureSchema();

	const runAsTransition = (fn: () => Promise<void>): Promise<void> =>
		new Promise<void>((resolve, reject) => {
			startTransition(() => {
				fn()
					.then(resolve)
					.catch((err) => reject(err));
			});
		});

	const handleUpdateProfilePicture = async ({fileKey}: {fileKey: string}): Promise<void> => {
		resetErrors();

		await runAsTransition(async () => {
			try {
				await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
					method: 'PUT',
					payload: {
						profile_picture: fileKey
					}
				});
				updateUserDataInStorage(fileKey);
				await mutate(CURRENT_USER_APIS.ME);
				showSuccessToast({
					title: t('core.successfully_updated'),
					message: '',
					t
				});
			} catch (error) {
				setErrors(error as Errors);
				throw error;
			}
		});
	};

	const handleRemoveProfilePicture = async (_data: {methods: UseFormReturn}): Promise<void> => {
		resetErrors();

		await runAsTransition(async () => {
			try {
				// Send remove to server
				await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
					method: 'PUT',
					payload: {
						profile_picture: ''
					}
				});
				// Update user data in storage and cookie
				updateUserDataInStorage('');
				// Refetch user data to update context and header
				await mutate(CURRENT_USER_APIS.ME);
				showSuccessToast({
					title: t('core.successfully_updated'),
					message: '',
					t
				});
			} catch (error) {
				setErrors(error as Errors);
				throw error;
			}
		});
	};

	return {
		loading: isPending,
		error,
		changeProfilePictureSchema,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture
	};
};
