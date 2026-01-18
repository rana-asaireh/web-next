'use client';

import React from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {IconHierarchy} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {formatDate} from '@bloovo/web-core/utils';

interface StageCardProps {
	stage: IStageTemplate;
	_index: number;
	onEditClick: (stage: IStageTemplate) => void;
	onDeleteClick: (stage: IStageTemplate, actionType: 'delete' | 'restore') => Promise<void>;
}

export const StageTemplateCard = ({stage, _index, onEditClick, onDeleteClick}: StageCardProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {name, fixed, deleted, created_at} = stage;
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const user =
		userFullData ??
		({} as Parameters<typeof SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilderTemplate>[0]['user']);

	const formattedCreatedOn = created_at
		? `${t('created_on')}: ${formatDate({
				dateString: created_at as string | Date,
				locale
			})}`
		: '';

	const handleEdit = (): void => {
		onEditClick(stage);
	};

	const handleDelete = async ({actionType}: {actionType: 'delete' | 'restore'}): Promise<void> => {
		await onDeleteClick(stage, actionType);
	};

	return (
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
			icon={<IconHierarchy />}
			title={name}
			subTitle={formattedCreatedOn}
			requiredPermissions={{
				add: [],
				edit: SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilderTemplate({user, websiteSettings})
					.requiredPermissions!,
				deleteRestore: SETTINGS_STAGE_BUILDER_PERMISSIONS.canDeleteStageBuilderTemplate({user, websiteSettings})
					.requiredPermissions!
			}}
			allowedUserTypes={[]}
			t={t}
			onClickEditButton={() => handleEdit()}
			onClickDeleteButton={({actionType}) => handleDelete({actionType: actionType as 'delete' | 'restore'})}
			actionsModalSchema={{
				type: 'danger',
				closeLabel: t('close'),
				submitLabel: t('submit')
			}}
			withBorder={true}
		/>
	);
};
