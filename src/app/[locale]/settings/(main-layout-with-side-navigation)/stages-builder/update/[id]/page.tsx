'use client';

import React from 'react';
import {Box, Text} from '@mantine/core';
import {useParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {APPLICATION_STAGES_APIS, STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/api';
import {useStagesList} from '@settings/_lib/hooks/stages-builder/stages-list/use-stages-list';
import {useStagesListActions} from '@settings/_lib/hooks/stages-builder/stages-list/use-stages-list-actions';
import {StageTemplateDetailCard} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-detail-card';
import {StageTemplateUpdateHeader} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stages-template-update-header';
import {StagesList} from '@settings/_lib/components/stages-builder/stages-list/stages-list';
import StageTemplateUpdateFormLoading from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-update-form-loading';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

const StageTemplateUpdatePage = (): React.ReactElement => {
	const {id} = useParams<{id: string}>();
	const t = useTranslations('stages_builder');
	const {
		data: template,
		isLoading: isLoadingTemplate,
		error: templateError
	} = useKbFetch<IStageTemplate>({
		url: STAGES_TEMPLATE_APIS.GET_TEMPLATE_BY_ID(id)
	});
	const {stagesData, isLoading: isLoadingStages, error: stagesError} = useStagesList({templateId: id});
	const {docs: stagesList, totalDocs, page = 1, totalPages} = stagesData || {};
	const {orderedStages, handleReorder, handleDeleteStage} = useStagesListActions({stagesList});

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StageTemplateUpdateHeader templateId={id} />}
			contentLoading={<StageTemplateUpdateFormLoading />}
			isLoading={isLoadingTemplate || isLoadingStages}
			error={templateError || stagesError}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			searchResetConfig={{
				keysToRevalidate: [APPLICATION_STAGES_APIS.GET_ALL]
			}}
			searchCustomConfigs={{
				customSearchKey: 'name'
			}}
		>
			<Box>
				<StageTemplateDetailCard template={template} />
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
