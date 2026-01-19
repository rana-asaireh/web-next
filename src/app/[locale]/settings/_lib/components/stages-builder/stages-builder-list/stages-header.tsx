'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/routes.constants';
import {useRouter} from 'next/navigation';

export const StagesHeader = (): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {isMediumScreen} = useScreen();
	const {userFullData} = useCurrentUserContext();
	const user =
		userFullData ??
		({} as Parameters<typeof SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilderList>[0]['user']);
	const router = useRouter();
	const handleCreateClick = (): void => {
		router.push(STAGES_BUILDER_ROUTES.Stages_Builder_List_Create);
	};

	return (
		<Flex gap="sm" direction={{base: 'column', sm: 'row'}} w="100%">
			<KbProtected {...SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilderList({user})}>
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
	);
};
