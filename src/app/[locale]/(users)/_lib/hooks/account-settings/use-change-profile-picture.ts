'use client';

import {useEffect, useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast, getLocalStorage, getSessionStorage} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {setUserDataStorage} from '@core-adapter/_lib/utils/client-storage-managment';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getChangeProfilePictureSchema} from '@users/_lib/utils/account-settings/change-profile-picture-schema';
import {IUserStorageData, IUseChangeProfilePictureReturn} from '@users/_lib/models/account-settings.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCurrentUserContext} from '@providers/current-user-provider';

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

export const useChangeProfilePicture = ({isUploading}: {isUploading: boolean}): IUseChangeProfilePictureReturn => {
	const t = useTranslations();
	const {userFullData} = useCurrentUserContext();
	const [loading, setLoading] = useState<boolean>(false);
	const [loadingRemove, setLoadingRemove] = useState<boolean>(false);
	const {error, setErrors, resetErrors} = useError();
	const changeProfilePictureSchema = getChangeProfilePictureSchema();
	const methods = useZodForm({
		inputSchema: changeProfilePictureSchema,
		defaultValues: {
			uploadedFile: userFullData?.profile_picture || ''
		} as FieldValues
	});
	// Track if we're currently deleting to prevent update from triggering
	const [isDeleting, setIsDeleting] = useState<boolean>(false);
	// Track previous value to detect changes
	const [previousFileValue, setPreviousFileValue] = useState<string | undefined>(userFullData?.profile_picture || '');

	// Shared logic for updating profile picture
	const updateProfilePictureApi = async (fileKey: string): Promise<void> => {
		await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
			method: 'PUT',
			payload: {
				profile_picture: fileKey
			}
		});
		updateUserDataInStorage(fileKey);
		await revalidateByBaseApiKeys({
			keysToRevalidate: [CURRENT_USER_APIS.ME]
		});
		showSuccessToast({
			message: t('core.successfully_updated')
		});
	};

	const handleUpdateProfilePicture = async ({fileKey}: {fileKey: string}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await updateProfilePictureApi(fileKey);
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setLoading(false);
		}
	};

	const handleRemoveProfilePicture = async (): Promise<void> => {
		resetErrors();
		setLoadingRemove(true);
		try {
			await updateProfilePictureApi('');
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setLoadingRemove(false);
		}
	};

	// Sync form when userFullData changes
	// Skip sync during deletion to prevent resetting form back
	useEffect(() => {
		if (!userFullData || isDeleting) return;
		methods.reset({
			uploadedFile: userFullData?.profile_picture || ''
		});
		// Update previousFileValue when syncing
		setPreviousFileValue(userFullData?.profile_picture || '');
	}, [userFullData, methods, isDeleting]);

	// Handle file deletion from delete button
	const handleFileDeleted = async (_data: {fileId: string}): Promise<void> => {
		// Set deleting flag to prevent useEffect from triggering update
		setIsDeleting(true);
		// Reset form to empty immediately to prevent useEffect from seeing old value
		methods.reset({
			uploadedFile: ''
		});
		setPreviousFileValue('');
		// Update profile picture to empty
		await handleRemoveProfilePicture();
		// Optimistically set to false immediately after operation completes
		setIsDeleting(false);
	};

	// Watch for userFullData updates to ensure isDeleting is reset when data syncs
	useEffect(() => {
		if (isDeleting && userFullData?.profile_picture === '') {
			setIsDeleting(false);
		}
	}, [userFullData?.profile_picture, isDeleting]);

	// Handle file upload/removal automatically
	const uploadedFile = methods.watch('uploadedFile');
	useEffect(() => {
		// Early returns: skip if conditions not met
		if (isDeleting || isUploading || loading || loadingRemove || uploadedFile === previousFileValue) return;
		// Skip if already synced
		if (uploadedFile === userFullData?.profile_picture) {
			setPreviousFileValue(uploadedFile);

			return;
		}
		const previousValue = previousFileValue;
		const currentProfilePicture = userFullData?.profile_picture;
		// Update previous value
		setPreviousFileValue(uploadedFile);

		// Handle removal (empty string or null)
		if (!uploadedFile || uploadedFile === '' || uploadedFile === null || uploadedFile === undefined) {
			if (previousValue && previousValue !== '' && previousValue !== currentProfilePicture && !isDeleting) {
				handleRemoveProfilePicture();
			}

			return;
		}
		// Handle file upload (string file key)
		if (typeof uploadedFile === 'string' && uploadedFile) {
			if (uploadedFile !== currentProfilePicture && uploadedFile !== '') {
				handleUpdateProfilePicture({fileKey: uploadedFile});
			}
		}
	}, [
		uploadedFile,
		userFullData?.profile_picture,
		isUploading,
		loading,
		loadingRemove,
		isDeleting,
		previousFileValue,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture
	]);

	return {
		loading,
		loadingRemove,
		error,
		changeProfilePictureSchema,
		methods,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture,
		handleFileDeleted
	};
};
