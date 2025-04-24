import useJbFetch from '@/core/hooks/use-jb-fetch';
import {EMPLOYERS_API_LINKS} from '../constants/apis';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {useParams} from 'next/navigation';

const useFetchEmployerData = (): {
	employerData?: IEmployer;
	isLoading?: boolean;
} => {
	const params = useParams();
	const employerId = params['employer-id'] as string;
	const {data: employerData, isLoading} = useJbFetch<IEmployer>({
		url: employerId
			? EMPLOYERS_API_LINKS.EMPLOYER_PROFILE_BY_ID(employerId)
			: API_LINKS.EMPLOYER_PROFILE
	});

	return {
		employerData,
		isLoading
	};
};

export default useFetchEmployerData;
