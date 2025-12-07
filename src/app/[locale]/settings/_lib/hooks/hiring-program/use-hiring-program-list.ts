import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';
import {
	IHiringProgramList,
	IUseHiringProgramListReturn
} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {useSearchParams} from 'next/navigation';

export const useHiringProgramList = (): IUseHiringProgramListReturn => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: hiringProgramListData,
		isLoading: isLoadingHiringProgramList,
		error: hiringProgramListError
	} = useKbFetch<IHiringProgramList>({
		url: `${HIRING_PROGRAM_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		hiringProgramListData,
		isLoadingHiringProgramList,
		hiringProgramListError
	};
};
