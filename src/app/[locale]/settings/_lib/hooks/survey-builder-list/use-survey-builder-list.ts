import {useSearchParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';
import {ISurveyList} from '@settings/_lib/models/survey-builder-list/survey-builder.interface';
import {Errors} from '@bloovo/web-core/models';

export const useSurveyBuilderList = (): {
	surveysData?: ISurveyList;
	isLoading: boolean;
	error?: Errors | null;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const {
		data: surveysData,
		isLoading,
		error
	} = useKbFetch<ISurveyList>({
		url: `${SURVEY_BUILDER_API_LINKS.GET_ALL}?${queryString}`
	});

	return {
		surveysData,
		isLoading,
		error
	};
};
