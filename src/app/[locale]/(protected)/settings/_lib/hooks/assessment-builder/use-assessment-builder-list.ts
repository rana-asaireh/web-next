import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ASSESSMENT_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {IAssessmentList} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {Errors} from '@bloovo/web-core/models';

export const useAssessmentBuilderList = (): {
	assessmentsData?: IAssessmentList;
	isLoading: boolean;
	error?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: assessmentsData,
		isLoading,
		error
	} = useKbFetch<IAssessmentList>({
		url: `${ASSESSMENT_BUILDER_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		assessmentsData,
		isLoading,
		error
	};
};
