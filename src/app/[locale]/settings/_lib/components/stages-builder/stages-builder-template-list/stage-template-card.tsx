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
import {StageTemplateModal} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-modal';

export const StageTemplateCard = ({template}: IStageCardTemplateProps): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {deleted, created_at} = template;
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const user =
		userFullData ??
		({} as Parameters<typeof SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilderTemplate>[0]['user']);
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
		isOpenTemplateModal,
		selectedTemplate,
		handleCloseModal
	} = useStageTemplateActions();
	const isCopyMode = isOpenTemplateModal && !!selectedTemplate && selectedTemplate._id === template._id;

	return (
		<>
			<KbListSecondaryCard
				item={{
					...template,
					canDeleted: !deleted,
					canRestore: deleted
				}}
				icon={<IconSitemap />}
				titleSchema={{fw: 600, maw: 'fit-content', c: 'misc.6'}}
				subTitle={formattedCreatedOn}
				requiredPermissions={{
					add: [],
					edit: SETTINGS_STAGE_BUILDER_PERMISSIONS.canUpdateStageBuilderTemplate({user, websiteSettings})
						.requiredPermissions!,
					deleteRestore: SETTINGS_STAGE_BUILDER_PERMISSIONS.canDeleteStageBuilderTemplate({
						user,
						websiteSettings
					}).requiredPermissions!
				}}
				t={t}
				onClickEditButton={() => handleEditClick(template)}
				onClickDeleteButton={handleDeleteClick}
				actionsModalSchema={{
					closeLabel: t('close'),
					submitLabel: t('submit')
				}}
				withBorder={true}
				withTooltip={true}
				extraActions={
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconCopy}
						onClick={() => handleCopyClick(template)}
						tooltipTitle={t('copy_template')}
					/>
				}
			/>
			{isCopyMode && (
				<StageTemplateModal
					isOpenTemplateModal={isOpenTemplateModal}
					onClose={handleCloseModal}
					template={selectedTemplate}
					modalTitle={t('copy_template')}
					submitLabel={t('submit')}
					isCopy={true}
				/>
			)}
		</>
	);
};
