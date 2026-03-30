import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {Flex, Text} from '@mantine/core';
import {ConvertedWeight} from '@settings/_lib/components/evaluation-form/converted-weight';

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
	disabled,
	isScoreShown,
	weight,
	required
}: {
	label: string;
	categoryIndex: number;
	criteriaIndex: number;
	disabled?: boolean;
	options: IKbOption[];
	isScoreShown?: boolean;
	weight?: number;
	required?: boolean;
}): InputSchema => {
	return {
		name: `submitted_survey.categories.${categoryIndex}.criteria.${criteriaIndex}.value`,
		inputType: INPUT_TYPE.RADIO,
		type: 'radioCard',
		isConnected: true,
		...(label
			? {
					label: (
						<Text fz="h5" fw={500}>
							{label}
							{required && (
								<Text component="span" mx="xs" c="danger">
									*
								</Text>
							)}
							<KbProtected isVisible={isScoreShown}>
								<ConvertedWeight textSchema={{fz: 'h5'}} weight={weight!} />
							</KbProtected>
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
		name: `submitted_survey.categories.${categoryIndex}.comment`,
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
						{t('general_comments')}
					</Text>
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
			type: 'radioCard',
			isConnected: true,
			label: t('recommendation'),
			size: 'sm',
			options,
			disabled
		};
	}
};

export const getInterviewerInformationSchema = ({
	t,
	disabled
}: {
	t: ITranslateFunction;
	disabled?: boolean;
}): InputSchema[] => {
	return [
		{
			name: 'first_name',
			inputType: INPUT_TYPE.TEXT,
			label: t('name'),
			disabled,
			columnsSpan: 6
		},

		{
			name: 'role',
			inputType: INPUT_TYPE.TEXT,
			label: t('role'),
			disabled,
			columnsSpan: 6
		},
		{
			name: 'date',
			inputType: INPUT_TYPE.DATE_PICKER,
			label: t('date'),
			disabled,
			columnsSpan: 6
		}
	];
};
