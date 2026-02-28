'use client';

import React from 'react';
import {Flex, Text} from '@mantine/core';
import {KbListPrimaryCardActionButtons} from '@bloovo/web-core/ui';
import {IconLink} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {getGraduateCardItemActionSchema} from '@graduates/_lib/utils/graduate-card-item-actions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

const GraduateCardActions = (): React.ReactNode => {
	const t = useTranslations('graduates_search');
	const actionsCardSchema = getGraduateCardItemActionSchema();
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<Flex justify="flex-end" w="100%" gap="sm">
			<Flex align="center" gap="xs" py="xs" px="sm" bg="primary.3" c="primary" bdrs="sm" w="fit-content">
				<IconLink size={18} stroke={2} />
				{/*TODO: Update when integration with BE */}
				<Text>{t('link_to', {name: 'ABC Enterprise'})}</Text>
			</Flex>
			<KbListPrimaryCardActionButtons
				actionsCardSchema={actionsCardSchema}
				isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			/>
		</Flex>
	);
};

export default GraduateCardActions;
