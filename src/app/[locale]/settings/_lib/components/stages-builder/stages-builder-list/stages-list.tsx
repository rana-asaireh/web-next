'use client';

import React from 'react';
import {Stack, Skeleton} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useStagesList} from '@/app/[locale]/settings/_lib/components/stages-builder/stages-builder-list/hooks/use-stages-list';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';
import {StagesHeader} from './stages-header';
import {StageCard} from './stage-card';
import {useStageCardActions} from '@/app/[locale]/settings/_lib/components/stages-builder/stages-builder-list/hooks/use-stage-card-actions';
import {useStageActions} from '@/app/[locale]/settings/_lib/components/stages-builder/stages-builder-list/hooks/use-stage-actions';

const StagesSkeleton = (): React.ReactElement => {
	return (
		<Stack gap="xs">
			{Array.from({length: 8}).map((_, index) => (
				<Skeleton key={index} height={60} radius="md" />
			))}
		</Stack>
	);
};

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

	const {handleEdit} = useStageCardActions();
	const {deleteStage} = useStageActions();

	const handleDeleteClick = async (stage: IStage, restore: boolean): Promise<void> => {
		await deleteStage(stage._id, restore);
	};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<StagesHeader onClickCreateButton={() => undefined} />}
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
						onDeleteClick={handleDeleteClick}
					/>
				))}
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default StagesList;
