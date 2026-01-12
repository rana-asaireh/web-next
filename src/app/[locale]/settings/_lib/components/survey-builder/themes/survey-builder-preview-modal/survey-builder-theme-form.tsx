import React from 'react';
import {Box} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {ISurveyBuilderThemeFormProps} from '@settings/_lib/models/survey-builder-themes.interface';
import {FeedBackForm} from '@settings/_lib/components/feedback-form/feedback-form';
import {IMarkingCriteria, ISurveyCategoryWithCriteria} from '@settings/_lib/models/feedback-form.interface';

import {
	getLevelMarkingCriteriaOptions,
	generatePreviewLayoutCategories
} from '@settings/_lib/utils/survey-builder/theme/survey-builder-theme-schema';
import {KbSafeCSS} from '@bloovo/web-core/ui';

const markingCriteria = getLevelMarkingCriteriaOptions();
const categories = generatePreviewLayoutCategories();

export const SurveyBuilderThemeForm = ({methods, themeContent}: ISurveyBuilderThemeFormProps): React.ReactElement => {
	return (
		<FormProvider {...methods}>
			<Box className="standard-evaluation-form">
				{themeContent && <KbSafeCSS css={themeContent} />}
				<FeedBackForm
					categories={categories as ISurveyCategoryWithCriteria[]}
					markingCriteria={markingCriteria as IMarkingCriteria[]}
					recommendationOptions={[]}
					title={''}
					isPreviewMode={true}
				/>
			</Box>
		</FormProvider>
	);
};
