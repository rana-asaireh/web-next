'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

interface StageCardProps {
	stage: IStage;
	index: number;
	onEditClick: (stage: IStage) => void;
	onDeleteClick: (stage: IStage, restore: boolean) => Promise<void>;
}

export const StageCard = ({stage, index, onEditClick, onDeleteClick}: StageCardProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {name, fixed, deleted} = stage;

	const handleEdit = (): void => {
		onEditClick(stage);
	};

	const handleDelete = async ({actionType}: {actionType: 'delete' | 'restore'}): Promise<void> => {
		await onDeleteClick(stage, actionType === 'restore');
	};

	return (
		<Flex align="center" gap="sm" w="100%" bg="white" p="md" style={{borderRadius: 'var(--mantine-radius-md)'}}>
			<Box w={30}>
				<Text fw={500} size="sm" c="gray.7">
					{index + 1}
				</Text>
			</Box>
			<Box flex={1}>
				<KbListSecondaryCard
					item={{
						...stage,
						canDeleted: !deleted && !fixed,
						canRestore: deleted,
						canEdit: !deleted,
						type: '',
						translations: {}
					}}
					title={name}
					requiredPermissions={{
						edit: [USER_PERMISSIONS.STAGE_BUILDER_UPDATE],
						deleteRestore: [USER_PERMISSIONS.STAGE_BUILDER_DELETE]
					}}
					allowedUserTypes={[]}
					t={t}
					onClickEditButton={handleEdit}
					onClickDeleteButton={handleDelete}
					actionsModalSchema={{
						type: 'danger',
						closeLabel: t('close'),
						submitLabel: t('submit')
					}}
					withTooltip={true}
				/>
			</Box>
		</Flex>
	);
};
