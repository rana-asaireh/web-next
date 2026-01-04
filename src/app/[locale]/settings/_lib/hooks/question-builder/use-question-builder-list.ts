import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IQuestionBuilderList,
	IUseQuestionBuilderList
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';

export const useQuestionBuilderList = (): IUseQuestionBuilderList => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const apiUrl = `${QUESTION_BUILDER_API.LIST}?${queryString}`;
	const {
		data: questionBuilderListData,
		error: questionBuilderListError,
		isLoading: isLoadingQuestionBuilderList
	} = useKbFetch<IQuestionBuilderList>({
		url: apiUrl
	});

	return {
		questionBuilderListData,
		isLoadingQuestionBuilderList,
		questionBuilderListError
	};
};
