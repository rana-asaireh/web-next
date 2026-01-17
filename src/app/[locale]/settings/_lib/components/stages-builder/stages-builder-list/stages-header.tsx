'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
// import {useSearchParams} from 'next/navigation';
import {useScreen} from '@bloovo/web-core/hooks';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
// import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/stages-builder-list/routes.constants';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';

export const StagesHeader = (): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {isMediumScreen} = useScreen();
	// const searchParams = useSearchParams();
	// const templateId = searchParams.get('template');

	const handleCreateClick = (): void => {
		// const createUrl = STAGES_BUILDER_ROUTES.STAGES_BUILDER_CREATE(templateId || undefined);
		// window.location.href = createUrl;
	};

	return (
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
					revalidateApiKey={STAGES_BUILDER_APIS.GET_ALL_STAGES}
					name="filter"
					defaultSelectedValue="active"
				/>
			</Box>
			<KbProtected {...SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilder()}>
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
