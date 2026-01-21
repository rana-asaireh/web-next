'use client';

import React from 'react';
import {Text, TextProps} from '@mantine/core';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {DEFAULT_EVALUATION_FORM_SCORE} from '@settings/_lib/constants/evaluation-form.constant';

export const ConvertedWeight = ({
	weight,
	textSchema = {fw: 400}
}: {
	weight: number;
	textSchema?: TextProps;
}): React.ReactElement => {
	const {settings} = useWebsiteSettings();
	const evaluationFormScore = settings?.evaluation_form_score ?? DEFAULT_EVALUATION_FORM_SCORE;
	const convertedWeight =
		settings?.enable_line_score_evaluation_form && evaluationFormScore !== DEFAULT_EVALUATION_FORM_SCORE
			? (weight * evaluationFormScore) / DEFAULT_EVALUATION_FORM_SCORE
			: weight;

	return (
		<Text mx="xs" span {...textSchema}>
			({convertedWeight}
			<KbProtected isVisible={evaluationFormScore === DEFAULT_EVALUATION_FORM_SCORE}>%</KbProtected>)
		</Text>
	);
};
