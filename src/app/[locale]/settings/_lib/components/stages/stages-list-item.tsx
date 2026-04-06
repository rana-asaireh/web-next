'use client';

import React from 'react';
import {Divider, Flex, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {SETTINGS_STAGES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IStagesListItem, IStagesListItemProps} from '@settings/_lib/models/stage.interface';
import {IconArrowsMove} from '@tabler/icons-react';
import {SETTINGS_STAGES_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';

export const StagesListItem = ({
	stage,
	stageOrder,
	isDragging,
	onDelete,
	templateId
}: IStagesListItemProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const tOthers = useTranslations('others');
	const locale = useLocale();
	const router = useRouter();
	const {userFullData: user} = useCurrentUserContext();
	const {fixed, deleted} = stage;
	const stageName = getFieldTranslation({field: stage, locale});
	const requiredPermissions = {
		add: [],
		edit:
			SETTINGS_STAGES_PERMISSIONS.canViewUpdateStagePage({
				user
			}).requiredPermissions || [],
		deleteRestore: SETTINGS_STAGES_PERMISSIONS.canDeleteStage().requiredPermissions || []
	};
	const navigateToEdit = (stageItem: IStagesListItem): void => {
		router.push(
			SETTINGS_STAGES_ROUTES.STAGE_BUILDER_UPDATE({
				templateId,
				stageId: stageItem._id
			})
		);
	};

	return (
		<Flex align="center" bdrs="md" bg="#ffffff" opacity={isDragging ? 0.5 : 1}>
			<Flex align="center" justify="center" gap="sm" mx="lg" w={50}>
				<IconArrowsMove visibility={fixed ? 'hidden' : 'visible'} size={16} />
				<Text size="md" fw={500} ta="center">
					{stageOrder}
				</Text>
			</Flex>
			<Divider orientation="vertical" me="sm" />
			<KbListSecondaryCard
				item={{
					...stage,
					name: stageName,
					canDeleted: !fixed && !deleted,
					canRestore: !!deleted
				}}
				requiredPermissions={requiredPermissions}
				t={t}
				onClickEditButton={() => navigateToEdit(stage)}
				onClickDeleteButton={onDelete}
				actionsModalSchema={{
					closeLabel: tOthers('close'),
					submitLabel: tOthers('submit')
				}}
			/>
		</Flex>
	);
};
