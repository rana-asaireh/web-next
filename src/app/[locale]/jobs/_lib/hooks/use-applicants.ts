import {Dispatch, SetStateAction, useState} from 'react';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IApplicant} from '../models/applicant.interface';
import useJbFetch from '@hooks/use-jb-fetch';

export const useApplicants = (): {
	applicantData: IApplicant | null;
	loading: boolean;
	error: string | null;
	setApplicantId: Dispatch<SetStateAction<string | undefined>>;
} => {
	const [applicantId, setApplicantId] = useState<string | undefined>(
		undefined
	);
	const {data, error} = useJbFetch<{data: IApplicant}>({
		url: `${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${applicantId}`,
		shouldHitApi: !!applicantId
	});

	return {
		applicantData: data?.data || null,
		loading: !data && !error && !!applicantId,
		error: error?.message || null,
		setApplicantId
	};
};
