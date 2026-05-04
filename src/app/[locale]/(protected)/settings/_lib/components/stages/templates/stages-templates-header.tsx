'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.stages.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {STAGES_APIS} from '@settings/_lib/constants/api';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useStagesTemplatesActions} from '@settings/_lib/hooks/stages/use-stages-templates-actions';
import {StagesTemplatesNameFormModal} from '@settings/_lib/components/stages/templates/stages-templates-name-form-modal';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const StagesTemplatesHeader = (): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext() || {};
	const {isOpenCreateModal, openCreateModal, closeCreateModal} = useStagesTemplatesActions();

	return (
		<>
			<Flex
				gap="sm"
				align="flex-start"
				justify={{base: 'flex-start', lg: 'flex-end'}}
				wrap={{base: 'wrap', md: 'nowrap'}}
				w="100%"
			>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
				>
					<DropdownStatusSearch revalidateApiKey={STAGES_APIS.GET_ALL_TEMPLATES} />
				</Box>
				<KbProtected
					{...SETTINGS_STAGE_TEMPLATES_PERMISSIONS.canCreateStageTemplate({
						user: user as IUserFullData,
						websiteSettings
					})}
				>
					<Box flex={1} w={{base: '100%', lg: 'auto'}}>
						<KbButton
							schema={{
								label: t('create_new'),
								size: 'lg',
								leftSection: <IconPlus size={20} stroke={2} />
							}}
							onClick={openCreateModal}
						/>
					</Box>
				</KbProtected>
			</Flex>
			<StagesTemplatesNameFormModal actionType="create" opened={isOpenCreateModal} onClose={closeCreateModal} />
		</>
	);
};
