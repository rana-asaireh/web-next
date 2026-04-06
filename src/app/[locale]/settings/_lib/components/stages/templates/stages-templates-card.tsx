'use client';

import React from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {IconSitemap, IconCopy} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {SETTINGS_STAGE_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {formatDate} from '@bloovo/web-core/utils';
import {IStageCardTemplateProps} from '@settings/_lib/models/stage.interface';
import {useStagesTemplatesActions} from '@settings/_lib/hooks/stages/use-stages-templates-actions';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {StagesTemplatesNameFormModal} from '@settings/_lib/components/stages/templates/stages-templates-name-form-modal';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const StagesTemplatesCard = ({template}: IStageCardTemplateProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const tOthers = useTranslations('others');
	const locale = useLocale();
	const {deleted, created_at} = template;
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext() || {};
	const formattedCreatedOn = created_at
		? `${t('created_on')}: ${formatDate({
				dateString: created_at,
				locale
			})}`
		: '';
	const {handleEditClick, handleDeleteClick, openCopyModal, isOpenCopyModal, closeCopyModal} =
		useStagesTemplatesActions();

	return (
		<>
			<KbListSecondaryCard
				item={{
					...template,
					canDeleted: !deleted,
					canRestore: deleted
				}}
				icon={<IconSitemap />}
				subTitle={formattedCreatedOn}
				requiredPermissions={{
					add: [],
					edit: user
						? SETTINGS_STAGE_TEMPLATES_PERMISSIONS.canViewStageTemplateUpdatePage({
								user: user as IUserFullData,
								websiteSettings
							}).requiredPermissions || []
						: [],
					deleteRestore: user
						? SETTINGS_STAGE_TEMPLATES_PERMISSIONS.canDeleteStageTemplate().requiredPermissions || []
						: []
				}}
				t={t}
				onClickEditButton={() => handleEditClick(template)}
				onClickDeleteButton={handleDeleteClick}
				actionsModalSchema={{
					closeLabel: tOthers('close'),
					submitLabel: tOthers('submit')
				}}
				extraActions={
					<KbCardActionButton
						color={LAYOUT_COLORS.BLACK}
						icon={IconCopy}
						onClick={openCopyModal}
						tooltipTitle={t('copy_template')}
					/>
				}
			/>
			<StagesTemplatesNameFormModal
				actionType="copy"
				opened={isOpenCopyModal}
				onClose={closeCopyModal}
				template={template}
			/>
		</>
	);
};
