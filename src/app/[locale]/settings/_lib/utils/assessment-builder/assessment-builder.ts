import {IAssessmentFormPayload} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';

// data comes from react-hook-form to format for API payload
export const formatAssessmentBuilderFormPayload = ({
	data
}: {
	data: IAssessmentFormPayload;
}): IAssessmentFormPayload => {
	const {questions, name, time, score, pass_score, description} = data;

	return {
		name,
		time,
		score,
		pass_score,
		description,
		questions: questions.map((question) => {
			const {input_definition, ...rest} = question;

			return {
				...rest,
				input_definition: {
					options: input_definition?.options?.map((opt) => ({
						option: opt.option,
						with_checkbox: opt.with_checkbox
					}))
				}
			};
		})
	};
};
