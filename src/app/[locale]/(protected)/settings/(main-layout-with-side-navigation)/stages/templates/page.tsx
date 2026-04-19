'use client';

import React, {useEffect} from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesTemplatesList} from '@settings/_lib/hooks/stages/use-stages-templates-list';
import {IStageTemplate} from '@settings/_lib/models/stage.interface';
import {STAGES_APIS} from '@settings/_lib/constants/api';
import {StagesTemplatesHeader} from '@settings/_lib/components/stages/templates/stages-templates-header';
import {StagesTemplatesCard} from '@settings/_lib/components/stages/templates/stages-templates-card';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

const StageTemplatesPage = (): React.ReactElement => {
	const {stagesTemplateData, isLoadingStagesTemplate, error} = useStagesTemplatesList();

	useEffect(() => {
		revalidateByBaseApiKeys({
			keysToRevalidate: [STAGES_APIS.GET_ALL_TEMPLATES],
			revalidate: true
		});
	}, []);

	const {docs: stages = [], totalDocs, page = 1, totalPages} = stagesTemplateData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesTemplatesHeader />}
			isLoading={isLoadingStagesTemplate}
			error={error}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			numberOfRightActions={2}
			numberOfLoadingActions={3}
			searchResetConfig={{
				keysToRevalidate: [STAGES_APIS.GET_ALL_TEMPLATES]
			}}
			searchCustomConfigs={{
				customSearchKey: 'query'
			}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="md">
				{stages.map((template: IStageTemplate) => (
					<StagesTemplatesCard key={template._id} template={template} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default StageTemplatesPage;
