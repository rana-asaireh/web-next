'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesTemplateList} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stages-template-list';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/apis';
import {StagesTemplateHeader} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-header';
import {StageTemplateCard} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-card';
import StagesSkeleton from '@settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-skeleton';

export const StagesTemplateList = (): React.ReactElement => {
	const {stagesTemplateData, isLoadingStagesTemplate, error} = useStagesTemplateList();
	const {docs: stages = [], totalDocs, page = 1, totalPages} = stagesTemplateData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesTemplateHeader />}
			isLoading={isLoadingStagesTemplate}
			error={error}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			contentLoading={<StagesSkeleton />}
			numberOfRightActions={1}
			searchResetConfig={{
				keepQueryParams: ['status', 'query'],
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates]
			}}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm" mt="sm">
				{stages.map((template: IStageTemplate) => (
					<StageTemplateCard key={template._id} template={template} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default StagesTemplateList;
