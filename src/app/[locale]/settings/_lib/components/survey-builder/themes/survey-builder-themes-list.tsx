'use client';

import KbPrimaryListLayout from '@/app/[locale]/(theme)/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import React from 'react';
import {useSurveyBuilderThemesList} from '../../../hooks/survey-builder/themes/use-survey-builder-theme-list';
import {SimpleGrid} from '@mantine/core';
import {ISurveyBuilderTheme} from '../../../models/survey-builder.interface';
import SurveyBuilderThemesCard from './survey-builder-themes-card';

const SurveyBuilderThemesList = (): React.ReactElement => {
	const {themesData, isLoading, error} = useSurveyBuilderThemesList();
	const {docs, totalDocs, page, totalPages} = themesData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			// numberOfRightActions={2}
			searchCustomConfigs={{customSearchKey: 'name'}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{docs?.map((theme: ISurveyBuilderTheme) => (
					<SurveyBuilderThemesCard key={theme._id} surveyBuilderTheme={theme} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default SurveyBuilderThemesList;
