'use client';

import {useEffect, useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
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
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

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

export const useChangeProfilePicture = ({
	t,
	userFullData,
	isUploading
}: IUseChangeProfilePictureParams): IUseChangeProfilePictureReturn => {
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
	// Track if we're currently reuploading to prevent interference
	const [isReuploading, setIsReuploading] = useState<boolean>(false);
	// Track previous value to detect changes
	const [previousFileValue, setPreviousFileValue] = useState<string | object | undefined>(
		userFullData?.profile_picture || ''
	);
	// Helper to extract file key from value
	const getFileKey = (value: string | object | undefined) => {
		if (!value) return undefined;
		if (typeof value === 'string') return value;

		return (value as {file_key?: string})?.file_key;
	};

	// Shared logic for updating profile picture
	const updateProfilePictureApi = async (fileKey: string): Promise<void> => {
		await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
			method: 'PUT',
			payload: {
				profile_picture: fileKey
			}
		});
		updateUserDataInStorage(fileKey);
		await mutate(CURRENT_USER_APIS.ME);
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

	const handleReuploadProfilePicture = async ({
		oldFileKey,
		newFileKey
	}: {
		oldFileKey: string;
		newFileKey: string;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		setIsReuploading(true);
		try {
			// Delete old file first
			if (oldFileKey && oldFileKey !== newFileKey) {
				await updateProfilePictureApi('');
			}
			// Upload new file
			await updateProfilePictureApi(newFileKey);
			// Optimistically set to false immediately after operations complete
			setIsReuploading(false);
		} catch (error) {
			setErrors(error as Error);
			setIsReuploading(false);
		} finally {
			setLoading(false);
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
		if (
			isDeleting ||
			isReuploading ||
			isUploading ||
			loading ||
			loadingRemove ||
			uploadedFile === previousFileValue
		)
			return;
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
			const previousFileKey = getFileKey(previousValue);
			if (previousFileKey && previousFileKey !== '' && previousFileKey !== currentProfilePicture && !isDeleting) {
				handleRemoveProfilePicture();
			}

			return;
		}
		// Handle file upload response with file_key (object)
		if (typeof uploadedFile === 'object' && uploadedFile !== null) {
			const fileKey = getFileKey(uploadedFile);
			if (fileKey) {
				const previousFileKey = getFileKey(previousValue);
				// Detect reupload: previous value was existing file and matches current profile picture
				const isReupload =
					previousFileKey &&
					typeof previousFileKey === 'string' &&
					previousFileKey !== '' &&
					previousFileKey !== fileKey &&
					previousFileKey === currentProfilePicture;

				if (isReupload) {
					handleReuploadProfilePicture({
						oldFileKey: previousFileKey,
						newFileKey: fileKey
					});
				} else {
					handleUpdateProfilePicture({fileKey});
				}
			}
		} else if (typeof uploadedFile === 'string' && uploadedFile) {
			// Handle existing file key (when form is initialized or changed)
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
		isReuploading,
		previousFileValue,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture,
		handleReuploadProfilePicture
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
