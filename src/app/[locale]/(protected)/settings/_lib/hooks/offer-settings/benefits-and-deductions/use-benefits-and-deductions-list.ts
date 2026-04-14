import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {
	IBenefitsAndDeductionsList,
	IUseBenefitsAndDeductionsListReturn
} from '@settings/_lib/models/benefits-and-deductions.interface';

/**
 * Hook to fetch the paginated list of benefits and deductions
 * Uses search params for pagination and filtering
 */
export const useBenefitsAndDeductionsList = (): IUseBenefitsAndDeductionsListReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);

	// Set default page if not provided
	if (!params.get('page')) {
		params.append('page', '1');
	}

	if (!params.get('status')) {
		params.append('status', 'active');
	}

	const queryString = params.toString();
	const apiUrlWithParams = `${BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL}&${queryString}`;

	const {
		data: benefitsListData,
		isLoading: isLoadingBenefitsList,
		error: benefitsListError
	} = useKbFetch<IBenefitsAndDeductionsList>({
		url: apiUrlWithParams
	});

	return {
		benefitsListData,
		isLoadingBenefitsList,
		benefitsListError
	};
};
