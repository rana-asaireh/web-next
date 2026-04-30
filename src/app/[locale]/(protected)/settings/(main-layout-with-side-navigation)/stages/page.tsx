'use client';

import React from 'react';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {STAGES_APIS} from '@settings/_lib/constants/api';
import {useStageList} from '@settings/_lib/hooks/stages/use-stage-list';
import {useStageListActions} from '@settings/_lib/hooks/stages/use-stage-list-actions';
import {StagesListHeader} from '@settings/_lib/components/stages/stages-list-header';
import {StagesList} from '@settings/_lib/components/stages/stages-list';
import StagesListLoading from '@settings/_lib/components/stages/stages-list-loading';

const StagesListPage = (): React.ReactElement => {
	const {stagesData, isLoading, error} = useStageList();
	const {docs: stagesList, totalDocs, page = 1, totalPages} = stagesData || {};
	const {orderedStages, handleReorder, handleDeleteStage} = useStageListActions({stagesList});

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
				keysToRevalidate: [STAGES_APIS.GET_ALL_STAGES]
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
