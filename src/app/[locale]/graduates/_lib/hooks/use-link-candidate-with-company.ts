import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getGraduateSearchCardActionsSchema} from '@graduates/_lib/utils/graduate-search.schema';
import {
	ILinkCandidateWithCompany,
	IUseLinkCandidateWithCompany
} from '@graduates/_lib/models/graduate-search-list.interface';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateJobList} from '@jobs/_lib/components/submit-job/utils/submit-job-utils';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {useRouter} from 'next/navigation';

export const useLinkCandidateWithCompany = ({
	handleModalClose
}: {
	handleModalClose: ((opened: boolean) => void) | undefined;
}): IUseLinkCandidateWithCompany => {
	const t = useTranslations('graduate_search');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const graduateSearchCardActionsSchema = getGraduateSearchCardActionsSchema({t});
	const methods = useZodForm<ILinkCandidateWithCompany>({
		inputSchema: graduateSearchCardActionsSchema
	});

	const handleSubmit = async ({payload}: {payload: ILinkCandidateWithCompany}) => {
		resetErrors();
		try {
			await kbFetch(GRADUATE_SEARCH_API_LINKS.LINK_CANDIDATE_WITH_COMPANY, {
				method: 'POST',
				payload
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
				message: t('successfully_linked')
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		handleSubmit,
		methods,
		graduateSearchCardActionsSchema
	};
};
