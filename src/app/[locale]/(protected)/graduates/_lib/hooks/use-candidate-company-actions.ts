import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {
	ILinkCandidateWithCompany,
	IUseCandidateCompanyAction
} from '@graduates/_lib/models/graduate-search-list.interface';
import {CandidateCompanyActionType} from '@graduates/_lib/models/candidate-company-action.type';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';

export const useCandidateCompanyActions = ({
	handleModalClose,
	candidateId
}: {
	handleModalClose: (opened: boolean) => void;
	candidateId: string;
}): IUseCandidateCompanyAction => {
	const t = useTranslations('graduates_search');
	const {setErrors, resetErrors} = useError();
	const [isLoading, setIsLoading] = useState(false);

	const CANDIDATE_COMPANY_ACTIONS_MAP: Record<
		CandidateCompanyActionType,
		{endpoint: (id: string) => string; message: string}
	> = {
		link: {
			endpoint: GRADUATE_SEARCH_API_LINKS.LINK_CANDIDATE_WITH_COMPANY,
			message: 'successfully_linked'
		},
		unlink: {
			endpoint: GRADUATE_SEARCH_API_LINKS.UNLINK_CANDIDATE_WITH_COMPANY,
			message: 'successfully_unlinked'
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
		setIsLoading(true);

		try {
			const {endpoint, message} = CANDIDATE_COMPANY_ACTIONS_MAP[type];
			await kbFetch(endpoint(candidateId), {
				method: 'PUT',
				...(payload ? {payload} : {})
			});
			await revalidateByBaseApiKeys({
				revalidate: true,
				keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
			});
			handleModalClose?.(false);
			showSuccessToast({
				message: t(message)
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	return {handleSubmit, isLoading};
};
