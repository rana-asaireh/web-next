import {useDisclosure} from '@mantine/hooks';
import {useEffect} from 'react';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {clearParamsFromSearchParams} from '@search/_lib/components/utils/extended-search-params';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {appendAdditionalParamsIntoUrlQuery, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {
	ILinkCandidateWithCompany,
	IUseBulkLinkCandidateSearchProps,
	IUseBulkLinkCandidateSearchReturn
} from '@graduates/_lib/models/graduate-search-list.interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

const useBulkLinkCandidateSearch = ({
	methods,
	isSelectAllPagesSelected,
	candidatesIds,
	onSuccessClearSelection,
	t
}: IUseBulkLinkCandidateSearchProps): IUseBulkLinkCandidateSearchReturn => {
	const [opened, {open, close}] = useDisclosure(false);
	const {error, setErrors, resetErrors} = useError();
	const searchParams = useSearchParams();

	useEffect(() => {
		if (opened) {
			methods.reset();
			resetErrors();
		}
	}, [opened]);

	const handleClose = (): void => {
		close();
		resetErrors();
	};

	const handleSubmit = async (payload: ILinkCandidateWithCompany): Promise<void> => {
		resetErrors();
		const updatedSearchParams = clearParamsFromSearchParams({searchParams, keysToClear: ['page']});
		const bulkLinkQuery = `?${appendAdditionalParamsIntoUrlQuery({
			searchParams: updatedSearchParams
		})}`;

		const bulkPayload = {
			...payload,
			all_applications: !!isSelectAllPagesSelected,
			selected_applications: isSelectAllPagesSelected ? [] : candidatesIds
		};

		try {
			await kbFetch(`${GRADUATE_SEARCH_API_LINKS.BULK_LINK_CANDIDATE_WITH_COMPANY}${bulkLinkQuery}`, {
				method: 'PUT',
				payload: bulkPayload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
			});
			handleClose();
			showSuccessToast({message: t('successfully_linked')});
			onSuccessClearSelection?.();
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	return {
		opened,
		error,
		open,
		handleClose,
		handleSubmit
	};
};

export default useBulkLinkCandidateSearch;
