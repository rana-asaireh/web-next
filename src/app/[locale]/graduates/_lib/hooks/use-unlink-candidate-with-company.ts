import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {IUseUnlinkCandidateWithCompany} from '@graduates/_lib/models/graduate-search-list.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {useRouter} from 'next/navigation';

export const useUnlinkCandidateWithCompany = ({
	handleModalClose
}: {
	handleModalClose: ((opened: boolean) => void) | undefined;
}): IUseUnlinkCandidateWithCompany => {
	const t = useTranslations('graduate_search');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();

	const handleSubmit = async () => {
		resetErrors();
		try {
			await kbFetch(GRADUATE_SEARCH_API_LINKS.UNLINK_CANDIDATE_WITH_COMPANY, {
				method: 'POST'
			});
			revalidateJobList({
				router,
				keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
			});
			if (handleModalClose) {
				handleModalClose(false);
			}
			showSuccessToast({
				t,
				message: t('successfully_unlink')
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		handleSubmit
	};
};
