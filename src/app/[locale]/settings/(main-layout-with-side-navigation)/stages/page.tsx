'use client';

import React from 'react';
import {KbDraggableList} from '@bloovo/web-core/ui';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {APPLICATION_STAGES_APIS} from '@settings/_lib/constants/api';
import {useStagesList} from '@settings/_lib/hooks/stages-builder/stages-list/use-stages-list';
import {useStagesListActions} from '@settings/_lib/hooks/stages-builder/stages-list/use-stages-list-actions';
import {StagesListHeader} from '@settings/_lib/components/stages-builder/stages-list/stages-list-header';
import {StagesListItem} from '@settings/_lib/components/stages-builder/stages-list/stages-list-item';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';
import {Box} from '@mantine/core';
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
			<Box>
				{!!orderedStages.length && (
					<KbDraggableList<IApplicationStage>
						items={orderedStages}
						onReorder={handleReorder}
						getId={(item) => item._id}
						dragOnWholeItem
						isItemDisabled={(stage) => stage.fixed}
						renderItem={(stage, index, _handle, isDragging) => (
							<StagesListItem
								stage={stage}
								order={index + 1}
								isDragging={isDragging}
								onDelete={handleDeleteStage}
							/>
						)}
					/>
				)}
			</Box>
		</KbPrimaryListLayout>
	);
};

export default StagesListPage;
