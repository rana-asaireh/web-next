'use client';

import {SimpleGrid} from '@mantine/core';
import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useAssessmentBuilderList} from '@settings/_lib/hooks/assessment-builder/use-assessment-builder-list';
import {AssessmentBuilderCard} from './assessment-builder-card';
import {AssessmentBuilderHeaderActions} from './assessment-builder-header-actions';
import {IAssessment} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import {useAssessmentBuilderActions} from '@settings/_lib/hooks/assessment-builder/use-assessment-builder-actions';

export const AssessmentBuilderList = (): React.ReactElement => {
	const {isLoading, assessmentsData, error} = useAssessmentBuilderList();

	const {
		docs: assessments = [],
		totalDocs,
		page,
		totalPages
	} = assessmentsData || {};
	const {onClickCreateButton} = useAssessmentBuilderActions();

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={error}
			headerSecondaryChildren={
				<AssessmentBuilderHeaderActions
					handleCreate={onClickCreateButton}
				/>
			}
			numberOfRightActions={2}
			searchCustomConfigs={{customSearchKey: 'query'}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{assessments?.map((assessment: IAssessment) => (
					<AssessmentBuilderCard
						key={assessment._id}
						assessment={assessment}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
