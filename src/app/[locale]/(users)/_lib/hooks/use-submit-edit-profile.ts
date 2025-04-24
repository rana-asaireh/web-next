import {useState} from 'react';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {FieldValues} from 'react-hook-form';
import useError from '@hooks/use-error';
import {showSuccessToast} from '@core/utils/notifications';
import {revalidateByExactMatchApiKeys} from '@core/utils/swr';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useRouter} from 'next/navigation';
import {ITranslateFunction} from '@core/models/translation.interface';
import {Errors} from '@core/models/error.class';
import {getCurrentUser} from '@users/_lib/utils/users-management';
import {setUserDataToken} from '@core/utils/token-management';
import {useCurrentUser} from '@/core/context/current-user-provider';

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
		return await jbFetch(API_LINKS.EDIT_PROFILE, {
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
				await updateUserDataCookie({data});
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
			currentUser.companyName = data.companyName;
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
