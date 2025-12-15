'use client';

import React from 'react';
import {useSurveyBuilderLayoutsList} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layout';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import {ISurveyBuilderLayout} from '@settings/_lib/models/survey-builder-layout.interface';
import {SurveyBuilderLayoutCard} from '@settings/_lib/components/survey-builder/layouts/survey-builder-layout-card';
import SurveyBuilderLayoutsHeaderActions from '@settings/_lib/components/survey-builder/layouts/survey-builder-layouts-header-actions';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';

const SurveyBuilderLayoutsList = (): React.ReactElement => {
	const {layoutsData, isLoading, error} = useSurveyBuilderLayoutsList();
	const {docs, totalDocs, page, totalPages} = layoutsData || {};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			headerSecondaryChildren={<SurveyBuilderLayoutsHeaderActions />}
			numberOfRightActions={2}
			searchCustomConfigs={{customSearchKey: 'name'}}
			searchResetConfig={{
				keepQueryParams: ['status'],
				keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_LAYOUTS]
			}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{docs?.map((layout: ISurveyBuilderLayout) => (
					<SurveyBuilderLayoutCard key={layout._id} layoutData={layout} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default SurveyBuilderLayoutsList;
