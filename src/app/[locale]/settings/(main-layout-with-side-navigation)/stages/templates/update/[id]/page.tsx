'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {useParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {STAGES_APIS} from '@settings/_lib/constants/api';
import {useStageList} from '@settings/_lib/hooks/stages/use-stage-list';
import {useStageListActions} from '@settings/_lib/hooks/stages/use-stage-list-actions';
import {StagesTemplatesDetailCard} from '@settings/_lib/components/stages/templates/stages-templates-detail-card';
import {StagesTemplatesUpdateHeader} from '@settings/_lib/components/stages/templates/stages-templates-update-header';
import {StagesList} from '@settings/_lib/components/stages/stages-list';
import StagesTemplatesUpdateFormLoading from '@settings/_lib/components/stages/templates/stages-templates-update-form-loading';
import {IStageTemplate} from '@settings/_lib/models/stage.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const StageTemplateUpdatePage = (): React.ReactElement => {
	const {id} = useParams<{id: string}>();
	const t = useTranslations('stages_builder');
	const {
		data: template,
		isLoading: isLoadingTemplate,
		error: templateError
	} = useKbFetch<IStageTemplate>({
		url: STAGES_APIS.GET_TEMPLATE_BY_ID(id)
	});
	const {stagesData, isLoading: isLoadingStages, error: stagesError} = useStageList({templateId: id});
	const {docs: stagesList, totalDocs, page = 1, totalPages} = stagesData || {};
	const {orderedStages, handleReorder, handleDeleteStage} = useStageListActions({stagesList});

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesTemplatesUpdateHeader templateId={id} />}
			contentLoading={<StagesTemplatesUpdateFormLoading />}
			isLoading={isLoadingTemplate || isLoadingStages}
			error={templateError || stagesError}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			searchResetConfig={{
				keysToRevalidate: [STAGES_APIS.GET_ALL_STAGES]
			}}
			searchCustomConfigs={{
				customSearchKey: 'name'
			}}
		>
			<Box>
				<StagesTemplatesDetailCard template={template} />
				<Box mt="xl">
					<Text fw="bold" mb="sm">
						{t('stages_builder_title')}
					</Text>
					<StagesList
						orderedStages={orderedStages}
						handleReorder={handleReorder}
						handleDeleteStage={handleDeleteStage}
						templateId={id}
					/>
				</Box>
			</Box>
		</KbPrimaryListLayout>
	);
};

export default StageTemplateUpdatePage;
