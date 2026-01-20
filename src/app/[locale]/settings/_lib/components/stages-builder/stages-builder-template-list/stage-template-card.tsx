'use client';

import React from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {IconSitemap} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {formatDate} from '@bloovo/web-core/utils';
import {IStageCardTemplateProps} from '@settings/_lib/models/stages-builder/stage.interface';

export const StageTemplateCard = ({stage, onEditClick, onDeleteClick}: IStageCardTemplateProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {deleted, created_on} = stage;
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const user =
		userFullData ??
		({} as Parameters<typeof SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilderTemplate>[0]['user']);
	const formattedCreatedOn = created_on
		? `${t('created_on')}: ${formatDate({
				dateString: created_on as string | Date,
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
					canDeleted: !deleted,
					canRestore: deleted,
					canEdit: !deleted,
					type: '',
					translations: stage.translations || {}
				} as Parameters<typeof KbListSecondaryCard>[0]['item']
			}
			icon={<IconSitemap />}
			titleSchema={{fw: 600, maw: 'fit-content', c: 'misc.6'}}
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
				closeLabel: t('close'),
				submitLabel: t('submit')
			}}
			withBorder={true}
			withTooltip={true}
		/>
	);
};
