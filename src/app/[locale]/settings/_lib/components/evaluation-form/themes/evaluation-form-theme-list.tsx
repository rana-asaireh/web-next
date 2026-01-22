'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import EvaluationFormThemeCard from './evaluation-form-theme-card';
import {IEvaluationFormTheme} from '@settings/_lib/models/evaluation-form.interface';
import {useEvaluationFormTheme} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-theme';

const EvaluationFormThemeList = (): React.ReactElement => {
	const {themesData, isLoading, error} = useEvaluationFormTheme();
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
				keysToRevalidate: [EVALUATION_FORM_API_LINKS.GET_ALL_THEMES]
			}}
			numberOfRightActions={0}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{themesDocs?.map((theme: IEvaluationFormTheme) => (
					<EvaluationFormThemeCard key={theme._id} evaluationFormTheme={theme} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default EvaluationFormThemeList;
