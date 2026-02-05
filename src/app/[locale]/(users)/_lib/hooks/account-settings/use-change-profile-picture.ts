'use client';

import {useState} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast, getLocalStorage, getSessionStorage} from '@bloovo/web-core/utils';
import {mutate} from 'swr';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {setCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataStorage, hasUserInStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {getChangeProfilePictureSchema} from '@users/_lib/utils/account-settings/change-profile-picture-schema';
import {InputSchema} from '@bloovo/web-core/ui';

const updateUserDataInStorage = (fileKey: string): void => {
	const rememberMe = hasUserInStorage();
	const storedUser = (getLocalStorage({name: 'user'}) || getSessionStorage({name: 'user'})) as {
		user?: IUserFullData;
		token: string;
		refresh_token: string;
	} | null;
	if (storedUser && storedUser.user) {
		// Update profile_picture in stored user data
		const updatedUserData = {
			...storedUser.user,
			profile_picture: fileKey
		};
		// Save updated user data back to storage
		const updatedStoredUser = {
			...storedUser,
			user: updatedUserData
		};
		setUserDataStorage({
			user: updatedStoredUser,
			remember: rememberMe
		});
		// Update cookie with updated user data
		setCurrentUser({
			userData: {
				...updatedUserData,
				accessToken: storedUser.token,
				refreshToken: storedUser.refresh_token
			},
			remember: rememberMe
		});
	}
};

export const useChangeProfilePicture = ({
	t
}: {
	t: ITranslateFunction;
}): {
	loading: boolean;
	loadingRemove: boolean;
	error: Errors | null;
	changeProfilePictureSchema: InputSchema[];
	handleUpdateProfilePicture: ({fileKey}: {fileKey: string}) => Promise<void>;
	handleRemoveProfilePicture: ({methods}: {methods: UseFormReturn}) => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const [loadingRemove, setLoadingRemove] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const changeProfilePictureSchema = getChangeProfilePictureSchema();
	const handleUpdateProfilePicture = async ({fileKey}: {fileKey: string}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			// Send update to server
			await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
				method: 'PUT',
				payload: {
					profile_picture: fileKey
				}
			});
			// Update user data in storage and cookie
			updateUserDataInStorage(fileKey);
			// Refetch user data to update context and header
			await mutate(CURRENT_USER_APIS.ME);
			showSuccessToast({
				// Use generic success message that exists in master-web/core
				title: t('core.successfully_updated'),
				message: '',
				t
			});
			setLoading(false);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const handleRemoveProfilePicture = async (_data: {methods: UseFormReturn}): Promise<void> => {
		resetErrors();
		setLoadingRemove(true);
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
				// Use generic success message that exists in master-web/core
				title: t('core.successfully_updated'),
				message: '',
				t
			});
			setLoadingRemove(false);
		} catch (error) {
			setErrors(error as Errors);
			setLoadingRemove(false);
		}
	};

	return {
		loading,
		loadingRemove,
		error,
		changeProfilePictureSchema,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture
	};
};
