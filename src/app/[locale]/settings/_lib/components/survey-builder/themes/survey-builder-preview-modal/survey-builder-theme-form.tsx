import React from 'react';
import {Box} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbSafeCSS} from '@bloovo/web-core/ui';
import {ISurveyBuilderThemeFormProps} from '@settings/_lib/models/survey-builder-themes.interface';
import {FeedBackForm} from '../../../feedback-form/feedback-form';
import {IMarkingCriteria, ISurveyCategoryWithCriteria} from '../../../../models/feedback-form.interface';

export const SurveyBuilderThemeForm = ({
	methods,
	themeContent,
	markingCriteria,
	categories
}: ISurveyBuilderThemeFormProps): React.ReactElement => {
	return (
		<FormProvider {...methods}>
			<Box className="standard-evaluation-form">
				{/* Apply theme CSS - Theme may set background color (e.g., green for Green Theme) */}
				{themeContent && <KbSafeCSS css={themeContent} />}
				{/* form UI */}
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
