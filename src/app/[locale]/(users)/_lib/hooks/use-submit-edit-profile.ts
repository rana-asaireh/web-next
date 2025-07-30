import {useState} from 'react';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {FieldValues} from 'react-hook-form';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useRouter} from 'next/navigation';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataToken} from '@auth/_lib/utils/token-management';
import {useCurrentUser} from '@/providers/current-user-provider';
import {useError} from '@bloovo/web-core/hooks';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';

const useSubmitEditProfile = (): {
	loading: boolean;
	error: Errors | null;
	submitEditProfile: ({
		data,
		t
	}: {
		data: FieldValues;
		t: (_key: string) => string;
	}) => Promise<unknown> | undefined;
	onFileDeleted?: ({fileId}: {fileId: string}) => void;
} => {
	const {fetchUser} = useCurrentUser();
	const [filesToBeDeleted, setFilesToBeDeleted] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const router = useRouter();

	const handleSubmitEdit = async ({
		payload
	}: {
		payload: FieldValues;
	}): Promise<unknown | undefined> => {
		return await kbFetch(API_LINKS.EDIT_PROFILE, {
			method: 'PATCH',
			payload
		});
	};

	const submitEditProfile = async ({
		data,
		t
	}: {
		data: FieldValues;
		t: ITranslateFunction;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await handleSubmitEdit({
				payload: {
					...data,
					filesToBeDeleted: filesToBeDeleted?.length
						? filesToBeDeleted
						: undefined
				}
			}).then(async (): Promise<void> => {
				showSuccessToast({
					message: t(
						'your_company_profile_information_successfully_updated'
					),
					t
				});
				await updateUserDataCookie({
					data
				});
				await Promise.all([
					revalidateByExactMatchApiKeys({
						keysToRevalidate: [
							ROUTES.EMPLOYER_PROFILE,
							API_LINKS.GET_REGISTRATION_VALUE
						]
					}),
					fetchUser()
				]);
				router.push(ROUTES.EMPLOYER_PROFILE, {scroll: true});
			});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const updateUserDataCookie = async ({
		data
	}: {
		data: FieldValues;
	}): Promise<void> => {
		const currentUser = await getCurrentUser();

		if (currentUser) {
			currentUser.translations = data.translations;
			await setUserDataToken({
				currentUser
			});
		}
	};
	const onFileDeleted = ({fileId}: {fileId: string}) => {
		setFilesToBeDeleted((prev: string[]) => [...prev, fileId]);
	};

	return {
		loading,
		error,
		submitEditProfile,
		onFileDeleted
	};
};

export default useSubmitEditProfile;
