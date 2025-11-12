'use client';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import QuestionBuilderFormLoading from '@settings/_lib/components/question-builder/question-builder-form-loading';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import {IQuestionBuilder} from '@settings/_lib/models/question-builder/question-builder.interface';
import QuestionBuilderForm from '@settings/_lib/components/question-builder/question-builder-form';
import {formatQuestionBuilderFormDefaultData} from '@settings/_lib/utils/question-builder/question-builder.util';
import {use} from 'react';

const QuestionBuilderUpdatePage: React.FC<{params: Promise<{id: string}>}> = ({
	params
}) => {
	const {id} = use(params);
	const {data: questionsData} = useKbFetch<IQuestionBuilder>({
		url: QUESTION_BUILDER_API.GET_BY_ID(id),
		shouldHitApi: !!id
	});

	const formattedQuestionsData = formatQuestionBuilderFormDefaultData({
		data: questionsData
	});

	return formattedQuestionsData ? (
		<QuestionBuilderForm questionsData={formattedQuestionsData} />
	) : (
		<QuestionBuilderFormLoading />
	);
};

export default QuestionBuilderUpdatePage;
