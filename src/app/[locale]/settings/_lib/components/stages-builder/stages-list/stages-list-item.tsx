'use client';

import React from 'react';
import {Divider, Flex, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IStagesListItemProps} from '@settings/_lib/models/stages-builder/stage.interface';
import {IconArrowsMove} from '@tabler/icons-react';
import {IApplicationStage} from '@jobs/_lib/models/application-stages.interface';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';

export const StagesListItem = ({
	stage,
	order,
	isDragging,
	onDelete,
	templateId
}: IStagesListItemProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const tOthers = useTranslations('others');
	const locale = useLocale();
	const router = useRouter();
	const {userFullData: user} = useCurrentUserContext();
	const requiredPermissions = {
		add: [],
		edit:
			SETTINGS_STAGE_BUILDER_PERMISSIONS.canViewUpdateStagePage({
				user
			}).requiredPermissions || [],
		deleteRestore:
			SETTINGS_STAGE_BUILDER_PERMISSIONS.canDeleteStage({
				user
			}).requiredPermissions || []
	};
	const {name, fixed, deleted} = stage;
	const stageName = getFieldTranslation({field: stage, locale}) || name;
	const navigateToEdit = (stageItem: IApplicationStage): void => {
		router.push(
			STAGES_BUILDER_ROUTES.STAGE_BUILDER_UPDATE({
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
					{order}
				</Text>
			</Flex>
			<Divider orientation="vertical" me="sm" />
			<KbListSecondaryCard
				item={{
					...stage,
					type: '',
					translations: stage.translations || {},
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
