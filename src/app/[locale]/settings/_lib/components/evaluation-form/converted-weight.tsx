'use client';

import React from 'react';
import {Text, TextProps} from '@mantine/core';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';

export const ConvertedWeight = ({
	weight,
	textSchema = {fw: 400}
}: {
	weight: number;
	textSchema?: TextProps;
}): React.ReactElement => {
	const {settings} = useWebsiteSettings();
	const evaluationFormScore = settings?.evaluation_form_score ?? 100;
	const convertedWeight =
		settings?.enable_line_score_evaluation_form && evaluationFormScore !== 100
			? (weight * evaluationFormScore) / 100
			: weight;

	return (
		<Text mx="xs" span {...textSchema}>
			({convertedWeight}
			<KbProtected isVisible={evaluationFormScore === 100}>%</KbProtected>)
		</Text>
	);
};
