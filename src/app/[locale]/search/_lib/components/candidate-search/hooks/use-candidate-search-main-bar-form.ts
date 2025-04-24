import {useCallback, useState} from 'react';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {useRouter} from 'next/navigation';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';

const useCandidateSearchMainBarForm = ({
	candidateSearchButtonSchema
}: {
	candidateSearchButtonSchema: IJbButton;
}): {
	candidateSearchButton: IJbButton;
	handleButtonDisabledStatus: (inputValue: string | undefined) => void;
	handleCandidateSearchSubmit: (data: string) => void;
} => {
	const [candidateSearchButton, setButtonSchema] = useState<IJbButton>(
		candidateSearchButtonSchema
	);
	const router = useRouter();

	// This function updates the `disabled` status of a button.
	// If the input value is an empty string, the button will be disabled; otherwise, it will be enabled.
	const handleButtonDisabledStatus = useCallback(
		(inputValue: string | undefined) => {
			setButtonSchema((prevSchema) => ({
				...prevSchema,
				disabled: inputValue?.trim()?.length === 0 || !inputValue
			}));
		},
		[]
	);

	const handleCandidateSearchSubmit = (data: string) => {
		router.push(`${CANDIDATE_ROUTES.CANDIDATE_SEARCH_LIST}?search=${data}`);
	};

	return {
		candidateSearchButton,
		handleButtonDisabledStatus,
		handleCandidateSearchSubmit
	};
};

export default useCandidateSearchMainBarForm;
