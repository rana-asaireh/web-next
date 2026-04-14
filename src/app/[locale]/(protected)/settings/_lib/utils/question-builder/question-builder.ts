import {
	IQuestionBuilder,
	IQuestionBuilderFormFormattedPayload,
	IQuestionBuilderFormPayload
} from '@settings/_lib/models/question-builder/question-builder.interface';
import {
	formatInputBuilderItemFormDefaultValue,
	formatInputBuilderItemPayload
} from '@settings/_lib/utils/input-builder/input-builder.utils';

// data comes from API to format for react-hook-form default values
export const formatQuestionBuilderFormDefaultData = ({
	data
}: {
	data?: IQuestionBuilder;
}): IQuestionBuilder | undefined => {
	if (!data) return;

	return {
		...data,
		questions: data.questions.map((question) => {
			return formatInputBuilderItemFormDefaultValue({
				inputBuilderItem: question
			});
		})
	};
};

// data comes from react-hook-form to format for API payload
export const formatQuestionBuilderFormPayload = ({
	data
}: {
	data: IQuestionBuilderFormPayload;
}): IQuestionBuilderFormFormattedPayload => {
	const {questions, name} = data;

	const formattedQuestions = questions.map((question) => {
		return formatInputBuilderItemPayload({inputBuilderItem: question});
	});

	return {
		name,
		questions: formattedQuestions
	};
};
