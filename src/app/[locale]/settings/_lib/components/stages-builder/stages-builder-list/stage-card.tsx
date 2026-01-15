'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IKbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';

interface StageCardProps {
	stage: IStage;
	index: number;
	onEditClick: (stage: IStage) => void;
	onDeleteClick: (stage: IStage, actionType: 'delete' | 'restore') => Promise<void>;
}

export const StageCard = ({stage, index, onEditClick, onDeleteClick}: StageCardProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {name, fixed, deleted} = stage;

	const handleEdit = (): void => {
		onEditClick(stage);
	};

	const handleDelete = async ({actionType}: {actionType: 'delete' | 'restore'}): Promise<void> => {
		await onDeleteClick(stage, actionType);
	};

	return (
		<Flex align="center" gap="sm" w="100%" bg="white" p="md" style={{borderRadius: 'var(--mantine-radius-md)'}}>
			<Box w={30}>
				<Text fw={500} size="sm" c="gray.7">
					{index + 1}
				</Text>
			</Box>
			<Box flex={1}>
				<KbListSecondaryCardActions
					requiredPermissions={{
						add: [],
						edit: SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilder().requiredPermissions!,
						deleteRestore: SETTINGS_STAGE_BUILDER_PERMISSIONS.canDeleteStagesBuilder().requiredPermissions!
					}}
					item={
						{
							...stage,
							canDeleted: !deleted && !fixed,
							canRestore: deleted,
							canEdit: !deleted,
							type: '',
							translations: {}
						} as unknown as IKbListSecondaryCardActions['item']
					}
					itemTitle={name}
					t={t}
					onClickEditButton={() => handleEdit()}
					onClickDeleteButton={({actionType}) => handleDelete({actionType})}
					actionsModalSchema={{
						type: 'danger',
						closeLabel: t('close'),
						submitLabel: t('submit')
					}}
				/>
			</Box>
		</Flex>
	);
};
