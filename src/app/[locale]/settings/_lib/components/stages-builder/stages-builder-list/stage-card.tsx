'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IStageCardProps} from '@settings/_lib/models/stages-builder/stage.interface';

export const StageCard = ({stage, index, onEditClick, onDeleteClick}: IStageCardProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {userFullData} = useCurrentUserContext();
	const user =
		userFullData ??
		({} as Parameters<typeof SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStagesBuilderList>[0]['user']);
	const {name, fixed, deleted} = stage;
	const handleEdit = (): void => {
		onEditClick(stage);
	};
	const handleDelete = async ({actionType}: {actionType: 'delete' | 'restore'}): Promise<void> => {
		await onDeleteClick(stage, actionType);
	};

	return (
		<Flex align="center" gap="sm" w="100%">
			<Box w={30}>
				<Text fw={500} size="sm" c="gray.7">
					{index + 1}
				</Text>
			</Box>
			<Box flex={1}>
				<KbListSecondaryCard
					item={
						{
							...stage,
							canDeleted: !deleted && !fixed,
							canRestore: deleted,
							canEdit: !deleted,
							type: '',
							translations: stage.translations || {}
						} as Parameters<typeof KbListSecondaryCard>[0]['item']
					}
					title={name}
					requiredPermissions={{
						add: [],
						edit: SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStagesBuilderList({user})
							.requiredPermissions!,
						deleteRestore: SETTINGS_STAGE_BUILDER_PERMISSIONS.canDeleteStagesBuilderList({user})
							.requiredPermissions!
					}}
					allowedUserTypes={[]}
					t={t}
					onClickEditButton={() => handleEdit()}
					onClickDeleteButton={({actionType}) =>
						handleDelete({actionType: actionType as 'delete' | 'restore'})
					}
					actionsModalSchema={{
						type: 'danger',
						closeLabel: t('close'),
						submitLabel: t('submit')
					}}
					withBorder={true}
				/>
			</Box>
		</Flex>
	);
};
