import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {useRouter} from 'next/navigation';
import {
	ILinkCandidateWithCompany,
	IUseCandidateCompanyAction
} from '@graduates/_lib/models/graduate-search-list.interface';
import {CandidateCompanyActionType} from '@graduates/_lib/models/candidate-company-action.type';

export const useCandidateCompanyActions = ({
	handleModalClose
}: {
	handleModalClose?: (opened: boolean) => void;
}): IUseCandidateCompanyAction => {
	const t = useTranslations('graduates_search');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const CANDIDATE_COMPANY_ACTIONS_MAP: Record<CandidateCompanyActionType, {endpoint: string; message: string}> = {
		link: {
			endpoint: GRADUATE_SEARCH_API_LINKS.LINK_CANDIDATE_WITH_COMPANY,
			message: 'successfully_linked'
		},
		unlink: {
			endpoint: GRADUATE_SEARCH_API_LINKS.UNLINK_CANDIDATE_WITH_COMPANY,
			message: 'successfully_unlink'
		}
	};

	const handleSubmit = async ({
		type,
		payload
	}: {
		type: CandidateCompanyActionType;
		payload?: ILinkCandidateWithCompany;
	}) => {
		resetErrors();
		try {
			const {endpoint, message} = CANDIDATE_COMPANY_ACTIONS_MAP[type];
			await kbFetch(endpoint, {
				method: 'POST',
				...(payload ? {payload} : {})
			});
			revalidateJobList({
				router,
				keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
			});
			handleModalClose?.(false);
			showSuccessToast({
				t,
				message: t(message)
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {handleSubmit};
};
