'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesList} from '@/app/[locale]/settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stages-list';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';
import {StagesTemplateHeader} from './stages-template-header';
import {StageTemplateCard} from './stage-template-card';
import {useStageCardActions} from '@/app/[locale]/settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-card-actions';
import StagesSkeleton from './stages-template-skeleton';

export const StagesTemplateList = (): React.ReactElement => {
	const {stagesData, isLoading, error} = useStagesList();
	const {docs: stages = [], totalDocs, page = 1, pages, totalPages} = stagesData || {};
	const pagesValue = pages || totalPages || 0;

	const {handleEdit, handleClickDeleteOrRestore} = useStageCardActions();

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
				{stages.map((stage: IStageTemplate, index: number) => (
					<StageTemplateCard
						key={stage._id}
						stage={stage}
						_index={index}
						onEditClick={handleEdit}
						onDeleteClick={handleClickDeleteOrRestore}
					/>
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default StagesTemplateList;
