import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IVisaManagementList} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {RECORD_STATUS_OPTIONS} from '@settings/_lib/constants/record-status.constants';
import {Errors} from '@bloovo/web-core/models';

export const useVisaManagementList = ({
	defaultStatus = RECORD_STATUS_OPTIONS.ACTIVE
}: {
	defaultStatus?: string;
}): {
	visaManagementListData: IVisaManagementList | undefined;
	isLoadingVisaManagementList: boolean;
	visaManagementListError: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('status')) params.append('status', defaultStatus);
	const queryString = params.toString();

	const apiUrl = `${VISA_MANAGEMENT_LINKS.GET_ALL_VISAS}?${queryString}`;
	const {
		data: visaManagementListData,
		error: visaManagementListError,
		isLoading: isLoadingVisaManagementList
	} = useKbFetch<IVisaManagementList>({
		url: apiUrl
	});

	return {
		visaManagementListData,
		isLoadingVisaManagementList,
		visaManagementListError
	};
};
