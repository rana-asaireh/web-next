'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesList} from '@settings/_lib/hooks/stages-builder/stages-builder-list/use-stages-list';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/apis';
import {StagesHeader} from '@settings/_lib/components/stages-builder/stages-builder-list/stages-header';
import {StageCard} from '@settings/_lib/components/stages-builder/stages-builder-list/stage-card';
import {useStageCardActions} from '@settings/_lib/hooks/stages-builder/stages-builder-list/use-stage-card-actions';
import StagesSkeleton from '@settings/_lib/components/stages-builder/stages-builder-list/stages-skeleton';

export const StagesList = (): React.ReactElement => {
	const {stagesData, isLoading, error} = useStagesList();
	const {docs: stages = [], totalDocs, page = 1, totalPages = 0} = stagesData || {};
	const {handleEdit, handleClickDeleteOrRestore} = useStageCardActions();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesHeader />}
			isLoading={isLoading}
			error={error}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			contentLoading={<StagesSkeleton />}
			numberOfRightActions={1}
			searchResetConfig={{
				keepQueryParams: ['filter', 'term'],
				keysToRevalidate: [STAGES_BUILDER_APIS.GET_ALL_STAGES]
			}}
		>
			<Stack gap="xs" mt="sm">
				{stages.map((stage: IStage, index: number) => (
					<StageCard
						key={stage._id}
						stage={stage}
						index={index}
						onEditClick={handleEdit}
						onDeleteClick={handleClickDeleteOrRestore}
					/>
				))}
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default StagesList;
