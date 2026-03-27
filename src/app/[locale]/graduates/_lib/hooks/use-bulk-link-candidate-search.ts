import {useDisclosure} from '@mantine/hooks';
import {useEffect} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {GRADUATE_SEARCH_API_LINKS} from '@graduates/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {clearParamsFromSearchParams} from '@search/_lib/components/utils/extended-search-params';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {appendAdditionalParamsIntoUrlQuery, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {
	ILinkCandidateWithCompany,
	IUseBulkLinkCandidateSearchReturn
} from '@graduates/_lib/models/graduate-search-list.interface';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';

const useBulkLinkCandidateSearch = ({methods}: {methods: UseFormReturn}): IUseBulkLinkCandidateSearchReturn => {
	const [opened, {open, close}] = useDisclosure(false);
	const [isSubmitted, setIsSubmitted] = useState(false);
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
		setIsSubmitted(false);
	};

	const handleSubmit = async ({
		payload,
		isSelectAllPagesSelected,
		candidatesIds,
		onSuccessClearSelection,
		t
	}: {
		payload: ILinkCandidateWithCompany;
		isSelectAllPagesSelected?: boolean;
		candidatesIds: string[];
		onSuccessClearSelection?: () => void;
		t: ITranslateFunction;
	}): Promise<void> => {
		resetErrors();
		const updatedSearchParams = clearParamsFromSearchParams({searchParams, keysToClear: ['page']});
		const bulkLinkQuery = `?${appendAdditionalParamsIntoUrlQuery({
			searchParams: updatedSearchParams
		})}`;

		const bulkPayload = {
			company: payload.company,
			note: payload.note,
			all_applications: !!isSelectAllPagesSelected,
			selected_applications: isSelectAllPagesSelected ? [] : candidatesIds
		};

		setIsSubmitted(true);
		try {
			await kbFetch(`${GRADUATE_SEARCH_API_LINKS.BULK_LINK_CANDIDATE_WITH_COMPANY}${bulkLinkQuery}`, {
				method: 'PUT',
				payload: bulkPayload
			});
			await revalidateByBaseApiKeys({
				revalidate: true,
				keysToRevalidate: [GRADUATE_SEARCH_API_LINKS.GRADUATE_SEARCH_LIST]
			});
			handleClose();
			showSuccessToast({message: t('successfully_linked')});
			onSuccessClearSelection?.();
		} catch (err) {
			setErrors(err as Errors);
		} finally {
			setIsSubmitted(false);
		}
	};

	return {
		opened,
		error,
		isSubmitted,
		open,
		handleClose,
		handleSubmit
	};
};

export default useBulkLinkCandidateSearch;
