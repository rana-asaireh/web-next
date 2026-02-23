'use client';

import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getChangeProfilePictureSchema} from '@users/_lib/utils/account-settings/change-profile-picture-schema';
import {IUseChangeProfilePictureReturn} from '@users/_lib/models/account-settings.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useFileUpload} from '@bloovo/web-core/inputs';
import {updateUserDataInStorage} from '@users/_lib/utils/users-storage';

export const useChangeProfilePicture = (): IUseChangeProfilePictureReturn => {
	const t = useTranslations();
	const {userFullData} = useCurrentUserContext();
	const {error, setErrors, resetErrors} = useError();
	const {onFileUploadEnd} = useFileUpload();
	const changeProfilePictureSchema = getChangeProfilePictureSchema();
	const methods = useZodForm({
		inputSchema: changeProfilePictureSchema,
		defaultValues: {
			profile_picture: userFullData?.profile_picture || ''
		} as FieldValues
	});

	const updateProfilePictureApi = async (fileKey: string): Promise<void> => {
		await kbFetch(ACCOUNT_SETTINGS_APIS.UPDATE_PROFILE_PICTURE, {
			method: 'PUT',
			payload: {
				profile_picture: fileKey
			}
		});
		await updateUserDataInStorage({newUserData: {profile_picture: fileKey}});
		await revalidateByBaseApiKeys({
			keysToRevalidate: [CURRENT_USER_APIS.ME]
		});
		showSuccessToast({
			message: t('core.successfully_updated')
		});
	};

	const handleFileUploadEnd = ({key}: {key: string}): void => {
		const profile_picture = methods.watch('profile_picture');
		resetErrors();
		updateProfilePictureApi(profile_picture as string)
			.then(() => {
				onFileUploadEnd({key});
			})
			.catch((error) => {
				setErrors(error as Error);
			});
	};

	const handleFileDeleted = (): void => {
		resetErrors();
		updateProfilePictureApi('').catch((error) => {
			setErrors(error as Error);
		});
	};

	return {
		error,
		methods,
		handleFileUploadEnd,
		handleFileDeleted
	};
};
