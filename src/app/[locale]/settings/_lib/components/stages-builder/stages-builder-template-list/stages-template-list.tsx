'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesTemplateList} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stages-template-list';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/apis';
import {StagesTemplateHeader} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-header';
import {StageTemplateCard} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-card';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import StagesSkeleton from '@settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-skeleton';

export const StagesTemplateList = (): React.ReactElement => {
	const {stagesData, isLoading, error} = useStagesTemplateList();
	const {docs: stages = [], totalDocs, page = 1, pages, totalPages} = stagesData || {};
	const pagesValue = pages || totalPages || 0;

	const {handleEdit, handleDeleteOrRestore} = useStageTemplateActions();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesTemplateHeader />}
			isLoading={isLoading}
			error={error}
			page={page}
			pages={pagesValue}
			totalDocs={totalDocs}
			contentLoading={<StagesSkeleton />}
			numberOfRightActions={1}
			searchResetConfig={{
				keepQueryParams: ['filter', 'term'],
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates]
			}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm" mt="sm">
				{stages.map((stage: IStageTemplate) => (
					<StageTemplateCard
						key={stage._id}
						stage={stage}
						onEditClick={handleEdit}
						onDeleteClick={handleDeleteOrRestore}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default StagesTemplateList;
