'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useSurveyBuilderList} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list';
import {SurveyBuilderListCard} from './survey-builder-list-card';
import {SurveyBuilderListHeaderActions} from './survey-builder-list-header-actions';
import {ISurvey} from '@settings/_lib/models/survey-builder-list.interface';
import {useSurveyBuilderListActions} from '@settings/_lib/hooks/survey-builder-list/use-survey-builder-list-actions';
import {SURVEY_BUILDER_API_LINKS} from '@settings/_lib/constants/api';

export const SurveyBuilderList = (): React.ReactElement => {
	const {isLoading, surveysData, error} = useSurveyBuilderList();
	const {docs: surveys = [], totalDocs, page, totalPages} = surveysData || {};
	const {onClickCreateButton} = useSurveyBuilderListActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			headerSecondaryChildren={<SurveyBuilderListHeaderActions handleCreate={onClickCreateButton} />}
			numberOfRightActions={2}
			searchResetConfig={{keysToRevalidate: [SURVEY_BUILDER_API_LINKS.GET_ALL_SURVEYS]}}
			searchCustomConfigs={{customSearchKey: 'name'}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{surveys?.map((survey: ISurvey) => <SurveyBuilderListCard key={survey._id} survey={survey} />)}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
