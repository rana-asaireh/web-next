'use client';

import React from 'react';
import {useSurveyBuilderThemesList} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-list';
import {SimpleGrid} from '@mantine/core';
import {ISurveyBuilderTheme} from '@settings/_lib/models/survey-builder-themes.interface';
import SurveyBuilderThemesCard from '@settings/_lib/components/survey-builder/themes/survey-builder-themes-card';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';

const SurveyBuilderThemesList = (): React.ReactElement => {
	const {themesData, isLoading, error} = useSurveyBuilderThemesList();
	const {docs: themesDocs, totalDocs, page, totalPages} = themesData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			searchCustomConfigs={{customSearchKey: 'name'}}
			searchResetConfig={{
				keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_THEMES]
			}}
			numberOfRightActions={0}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{themesDocs?.map((theme: ISurveyBuilderTheme) => (
					<SurveyBuilderThemesCard key={theme._id} surveyBuilderTheme={theme} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default SurveyBuilderThemesList;
