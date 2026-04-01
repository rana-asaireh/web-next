'use client';

import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {APPLICATION_STAGES_APIS} from '@settings/_lib/constants/api';
import {useStagesList} from '@settings/_lib/hooks/stages-builder/stages-list/use-stages-list';
import {useStagesListActions} from '@settings/_lib/hooks/stages-builder/stages-list/use-stages-list-actions';
import {StagesListHeader} from '@settings/_lib/components/stages-builder/stages-list/stages-list-header';
import {StagesList} from '@settings/_lib/components/stages-builder/stages-list/stages-list';
import StagesListLoading from '@settings/_lib/components/stages-builder/stages-list/stages-list-loading';

const StagesListPage = (): React.ReactElement => {
	const {stagesData, isLoading, error} = useStagesList();
	const {docs: stagesList, totalDocs, page = 1, totalPages} = stagesData || {};
	const {orderedStages, handleReorder, handleDeleteStage} = useStagesListActions({stagesList});

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesListHeader />}
			contentLoading={<StagesListLoading />}
			isLoading={isLoading}
			error={error}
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
			<StagesList
				orderedStages={orderedStages}
				handleReorder={handleReorder}
				handleDeleteStage={handleDeleteStage}
			/>
		</KbPrimaryListLayout>
	);
};

export default StagesListPage;
