import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo, ReactNode, useMemo} from 'react';
import {
	getAssessmentNameInputSchema,
	getAssessmentTimeInputSchema,
	getAssessmentScoreInputSchema,
	getAssessmentPassScoreInputSchema,
	getAssessmentDescriptionInputSchema
} from '@settings/_lib/utils/assessment-builder/assessment-builder-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const AssessmentBuilderNameInputSection = ({
	editMode = false
}: {
	editMode?: boolean;
}): ReactNode => {
	const t = useTranslations('assessment_builder');
	const title = editMode
		? t('update_assessment')
		: t('create_new_assessment');

	const schemas = useMemo(
		() => ({
			name: getAssessmentNameInputSchema({t}),
			time: getAssessmentTimeInputSchema({t}),
			score: getAssessmentScoreInputSchema({t}),
			passScore: getAssessmentPassScoreInputSchema({t}),
			description: getAssessmentDescriptionInputSchema({t})
		}),
		[t]
	);

	return (
		<KbListPrimaryCard>
			<Stack>
				<Title order={6}>{title}</Title>
				<KbInputsRenderer inputSchema={schemas.name} />
				<KbInputsRenderer inputSchema={schemas.time} />
				<KbInputsRenderer inputSchema={schemas.score} />
				<KbInputsRenderer inputSchema={schemas.passScore} />
				<KbInputsRenderer inputSchema={schemas.description} />
			</Stack>
		</KbListPrimaryCard>
	);
};

export default memo(AssessmentBuilderNameInputSection);
