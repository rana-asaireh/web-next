import {EMPLOYERS_APIS} from '../constants/apis';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const useFetchEmployerData = (): {
	employerData?: IEmployer;
	isLoading?: boolean;
} => {
	const params = useParams();
	const employerId = params['employer-id'] as string;
	const {data: employerData, isLoading} = useKbFetch<IEmployer>({
		url: employerId
			? EMPLOYERS_APIS.EMPLOYER_PROFILE_BY_ID(employerId)
			: API_LINKS.EMPLOYER_PROFILE
	});

	return {
		employerData,
		isLoading
	};
};

export default useFetchEmployerData;
