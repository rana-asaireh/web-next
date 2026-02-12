'use client';

import {useTransition, useEffect, useRef} from 'react';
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
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const changeProfilePictureSchema = getChangeProfilePictureSchema();
	const methods = useZodForm({
		inputSchema: changeProfilePictureSchema,
		defaultValues: {
			uploadedFile: userFullData?.profile_picture || ''
		} as FieldValues
	});

	// Track if we're currently deleting to prevent update from triggering
	const isDeletingRef = useRef<boolean>(false);
	// Track previous value to detect changes
	const previousFileValueRef = useRef<string | object | undefined>(userFullData?.profile_picture || '');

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
					message: t('core.successfully_updated')
				});
			} catch (error) {
				setErrors(error as Error);
			}
		});
	};

	const handleRemoveProfilePicture = async (): Promise<void> => {
		resetErrors();
		await runAsTransition(async () => {
			try {
				await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
					method: 'PUT',
					payload: {
						profile_picture: ''
					}
				});
				updateUserDataInStorage('');
				await mutate(CURRENT_USER_APIS.ME);
				showSuccessToast({
					message: t('core.successfully_updated')
				});
			} catch (error) {
				setErrors(error as Error);
			}
		});
	};

	// Sync form when userFullData changes
	// Skip sync during deletion to prevent resetting form back
	useEffect(() => {
		if (!userFullData || isDeletingRef.current) return;
		methods.reset({
			uploadedFile: userFullData?.profile_picture || ''
		});
		// Update previousFileValueRef when syncing
		previousFileValueRef.current = userFullData?.profile_picture || '';
	}, [userFullData, methods]);

	// Handle file deletion from delete button
	const handleFileDeleted = async (_data: {fileId: string}): Promise<void> => {
		// Set deleting flag to prevent useEffect from triggering update
		isDeletingRef.current = true;
		// Reset form to empty immediately to prevent useEffect from seeing old value
		methods.reset({
			uploadedFile: ''
		});
		previousFileValueRef.current = '';
		// Update profile picture to empty
		await handleRemoveProfilePicture();
		// Wait a bit to ensure mutate completes and userFullData updates before allowing updates again
		setTimeout(() => {
			isDeletingRef.current = false;
		}, 1000);
	};

	// Handle file upload/removal automatically
	const uploadedFile = methods.watch('uploadedFile');
	useEffect(() => {
		// Skip during deletion to prevent triggering update after deletion
		if (isDeletingRef.current) return;
		// Skip if uploading or loading
		if (isUploading || isPending) return;
		// Skip if value hasn't changed
		if (uploadedFile === previousFileValueRef.current) return;
		// Skip if it matches current user profile picture (already synced)
		if (uploadedFile === userFullData?.profile_picture) {
			previousFileValueRef.current = uploadedFile;

			return;
		}
		// Store previous value
		const previousValue = previousFileValueRef.current;
		previousFileValueRef.current = uploadedFile;
		// Handle file removal (empty string or null)
		if (uploadedFile === '' || uploadedFile === null || uploadedFile === undefined) {
			// Only trigger if there was a previous value (not initial load) and we're not deleting
			if (
				previousValue &&
				previousValue !== '' &&
				previousValue !== userFullData?.profile_picture &&
				!isDeletingRef.current
			) {
				handleRemoveProfilePicture();
			}

			return;
		}
		// Handle file upload response with file_key
		if (typeof uploadedFile === 'object' && uploadedFile !== null) {
			const fileKey =
				(uploadedFile as {file_key?: string})?.file_key ||
				(uploadedFile as {_id?: string})?._id ||
				(uploadedFile as {id?: string})?.id;

			if (fileKey && typeof fileKey === 'string') {
				handleUpdateProfilePicture({
					fileKey
				});
			}
		} else if (typeof uploadedFile === 'string' && uploadedFile) {
			// Handle existing file key (when form is initialized or changed)
			// Only update if it's different from current profile picture and not empty
			if (uploadedFile !== userFullData?.profile_picture && uploadedFile !== '') {
				handleUpdateProfilePicture({
					fileKey: uploadedFile
				});
			}
		}
	}, [
		uploadedFile,
		userFullData?.profile_picture,
		isUploading,
		isPending,
		handleUpdateProfilePicture,
		handleRemoveProfilePicture,
		methods
	]);

	return {
		loading: isPending,
		error,
		changeProfilePictureSchema,
		methods,
		handleFileDeleted
	};
};
