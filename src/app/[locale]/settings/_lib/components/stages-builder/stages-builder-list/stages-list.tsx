'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesList} from '@/app/[locale]/settings/_lib/hooks/stages-builder/use-stages-list';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';
import {StagesHeader} from './stages-header';
import {StageCard} from './stage-card';
import {useStageCardActions} from '@/app/[locale]/settings/_lib/hooks/stages-builder/use-stage-card-actions';
import StagesSkeleton from './stages-skeleton';

export const StagesList = (): React.ReactElement => {
	const {stagesData, isLoading, error} = useStagesList();
	const {docs: stages = [], totalDocs, page = 1, limit = 1} = stagesData || {};
	const totalPages = stagesData && totalDocs && limit ? Math.ceil(totalDocs / limit) : 0;

	const totalDocsValue =
		stagesData !== undefined
			? totalDocs !== undefined && totalDocs !== null
				? totalDocs === 0
					? 1
					: totalDocs
				: 1
			: totalDocs;

	const {handleEdit, handleClickDeleteOrRestore} = useStageCardActions();

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesHeader />}
			isLoading={isLoading}
			error={error}
			page={page}
			pages={totalPages}
			totalDocs={totalDocsValue}
			contentLoading={<StagesSkeleton />}
			numberOfRightActions={1}
			searchResetConfig={{
				keysToRevalidate: [STAGES_BUILDER_APIS.GET_LIST('')]
			}}
			searchCustomConfigs={{customSearchKey: 'term'}}
			customPageKey="page"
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
