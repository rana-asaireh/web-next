'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const StageTemplateUpdateHeader = ({templateId}: {templateId: string}): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const router = useRouter();
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const handleCreateNew = (): void => {
		router.push(STAGES_BUILDER_ROUTES.STAGE_BUILDER_TEMPLATE_STAGE_CREATE(templateId));
	};

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			w="100%"
		>
			<KbProtected
				{...SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilderTemplate({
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
						onClick={handleCreateNew}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
