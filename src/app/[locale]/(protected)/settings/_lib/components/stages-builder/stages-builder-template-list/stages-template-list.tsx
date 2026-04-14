'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesTemplateList} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stages-template-list';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/api';
import {StagesTemplateHeader} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-header';
import {StageTemplateCard} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-card';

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
			numberOfRightActions={2}
			numberOfLoadingActions={3}
			searchResetConfig={{
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_TEMPLATES]
			}}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="md">
				{stages.map((template: IStageTemplate) => (
					<StageTemplateCard key={template._id} template={template} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default StagesTemplateList;
