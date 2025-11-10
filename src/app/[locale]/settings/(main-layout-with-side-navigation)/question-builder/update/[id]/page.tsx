'use client';

import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import QuestionBuilderFormLoading from '@settings/_lib/components/question-builder/question-builder-form-loading';
import {QUESTION_BUILDER_API} from '@settings/_lib/constants/api';
import {IQuestionBuilder} from '@settings/_lib/models/question-builder/question-builder.interface';
import QuestionBuilderForm from '@settings/_lib/components/question-builder/question-builder-form';
import {use} from 'react';
import {formatQuestionBuilderFormDefaultData} from '@/app/[locale]/settings/_lib/utils/question-builder.util';

const QuestionBuilderUpdatePage: React.FC<{params: Promise<{id: string}>}> = ({
	params
}) => {
	const {id} = use(params);
	const {data: questionsData} = useKbFetch<IQuestionBuilder>({
		url: QUESTION_BUILDER_API.GET_BY_ID(id),
		shouldHitApi: !!id
	});

	const formatedQuestionsData = formatQuestionBuilderFormDefaultData({
		data: questionsData
	});

	return formatedQuestionsData ? (
		<QuestionBuilderForm questionsData={formatedQuestionsData} />
	) : (
		<QuestionBuilderFormLoading />
	);
};

export default QuestionBuilderUpdatePage;
