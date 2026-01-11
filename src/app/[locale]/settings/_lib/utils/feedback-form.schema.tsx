import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {RadioType} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {Flex, Text} from '@mantine/core';

export const getCriteriaYesNoQuestionOptions = ({t}: {t: ITranslateFunction}): IKbOption[] => {
	return [
		{
			label: t('yes'),
			value: 'yes',
			id: 'yes'
		},
		{
			label: t('no'),
			value: 'no',
			id: 'no'
		}
	];
};

export const getCriteriaOptions = ({
	label,
	categoryIndex,
	criteriaIndex,
	options,
	disabled
}: {
	label: string;
	categoryIndex: number;
	criteriaIndex: number;
	disabled?: boolean;
	options: IKbOption[];
}): InputSchema => {
	return {
		name: `submitted_survey.categories.${categoryIndex}.criteria.${criteriaIndex}.value`,
		inputType: INPUT_TYPE.RADIO,
		type: 'radioCardConnected' as RadioType,
		...(label
			? {
				label: (
					<Text fz="h5" fw={500}>
						{label}
					</Text>
				)
			}
			: {}),
		size: 'sm',
		disabled,
		options
	};
};

export const getCategoryCommentSchema = ({
	categoryIndex,
	disabled,
	t
}: {
	categoryIndex: number;
	disabled?: boolean;
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: `submitted_survey.categories.${categoryIndex}.comments`,
		inputType: INPUT_TYPE.TEXT_AREA,
		label: (
			<Text fz="18px" fw={500}>
				{t('comment')}
			</Text>
		),
		resize: 'vertical',
		disabled
	};
};

export const getCriteriaFreeTextTypeQuestionTextSchmema = ({
	categoryIndex,
	criteriaIndex,
	disabled
}: {
	categoryIndex: number;
	criteriaIndex: number;
	disabled?: boolean;
}): InputSchema => {
	return {
		name: `submitted_survey.categories.${categoryIndex}.criteria.${criteriaIndex}.display_name`,
		inputType: INPUT_TYPE.TEXT,
		disabled
	};
};

export const getFeedbackFormGeneralCommentsSchema = ({
	t,
	disabled
}: {
	t: ITranslateFunction;
	disabled?: boolean;
}): InputSchema => {
	{
		return {
			name: 'submitted_survey.comment',
			inputType: INPUT_TYPE.TEXT_AREA,
			disabled,
			label: (
				<Flex>
					<Text fz="18px" fw={500}>
						{t('general_comments')}{' '}
					</Text>{' '}
					<Text>{t('justification')}</Text>
				</Flex>
			),
			placeholder: t('enter_comments'),
			resize: 'vertical'
		};
	}
};

export const getFeedbackFormRecommendationOptionsSchema = ({
	t,
	options,
	disabled
}: {
	t: ITranslateFunction;
	options: IKbOption[];
	disabled?: boolean;
}): InputSchema => {
	{
		return {
			name: 'submitted_survey.selected_recommendation_option',
			inputType: INPUT_TYPE.RADIO,
			type: 'radioCardConnected' as RadioType,
			label: t('recommendation'),
			size: 'sm',
			options,
			disabled
		};
	}
};
