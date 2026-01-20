'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/apis';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useStageTemplateActions} from '@settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-template-actions';
import {StageTemplateModal} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-modal';

export const StagesTemplateHeader = (): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {isMediumScreen} = useScreen();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData} = useCurrentUserContext();
	const user =
		userFullData ??
		({} as Parameters<typeof SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilderTemplate>[0]['user']);
	const {isOpenTemplateModal, handleCreateClick, handleCloseModal} = useStageTemplateActions();

	return (
		<>
			<Flex gap="sm" direction={{base: 'column', sm: 'row'}} w="100%">
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
					miw={100}
				>
					<DropdownStatusSearch
						revalidateApiKey={STAGES_TEMPLATE_APIS.GET_ALL_Templates}
						name="status"
						defaultSelectedValue="active"
					/>
				</Box>
				<KbProtected
					{...SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilderTemplate({user, websiteSettings})}
				>
					<Box w={{base: '100%', lg: 'auto'}}>
						<KbButton
							schema={{
								label: t('create_new'),
								leftSection: <IconPlus size={20} stroke={2} />,
								size: 'lg',
								fullWidth: !!isMediumScreen
							}}
							onClick={handleCreateClick}
						/>
					</Box>
				</KbProtected>
			</Flex>
			<StageTemplateModal
				isOpenTemplateModal={isOpenTemplateModal}
				onClose={handleCloseModal}
				modalTitle={t('create_new_template')}
				submitLabel={t('create')}
			/>
		</>
	);
};
