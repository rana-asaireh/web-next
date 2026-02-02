'use client';

import React from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {IconSitemap, IconCopy} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {formatDate} from '@bloovo/web-core/utils';
import {IStageCardTemplateProps} from '@settings/_lib/models/stages-builder/stage.interface';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {StageTemplateModalCopy} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-modal-copy';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const StageTemplateCard = ({template}: IStageCardTemplateProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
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
	const {
		handleEditClick,
		handleDeleteClick,
		handleCopyClick,
		isOpenCopyModal,
		selectedTemplateForCopy,
		handleCloseCopyModal
	} = useStageTemplateActions();
	const isCopyMode = isOpenCopyModal && !!selectedTemplateForCopy && selectedTemplateForCopy._id === template._id;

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
				titleSchema={{maw: 'fit-content'}}
				requiredPermissions={{
					add: [],
					edit: user
						? SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilderTemplate({
								user: user as IUserFullData,
								websiteSettings
							}).requiredPermissions || []
						: [],
					deleteRestore: user
						? SETTINGS_STAGE_BUILDER_PERMISSIONS.canDeleteStageBuilderTemplate({
								user: user as IUserFullData,
								websiteSettings
							}).requiredPermissions || []
						: []
				}}
				t={t}
				onClickEditButton={() => handleEditClick(template)}
				onClickDeleteButton={handleDeleteClick}
				actionsModalSchema={{
					closeLabel: t('close'),
					submitLabel: t('submit')
				}}
				extraActions={
					<KbCardActionButton
						color={LAYOUT_COLORS.BLACK}
						icon={IconCopy}
						onClick={() => handleCopyClick(template)}
						tooltipTitle={t('copy')}
					/>
				}
			/>
			{isCopyMode && (
				<StageTemplateModalCopy
					isOpenTemplateModal={isOpenCopyModal}
					onClose={handleCloseCopyModal}
					template={selectedTemplateForCopy}
					modalTitle={t('copy')}
					submitLabel={t('submit')}
				/>
			)}
		</>
	);
};
