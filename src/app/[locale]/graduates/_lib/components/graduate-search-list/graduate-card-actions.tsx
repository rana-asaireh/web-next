'use client';

import React from 'react';
import {Flex, Text, Tooltip} from '@mantine/core';
import {KbListPrimaryCardActionButtons} from '@bloovo/web-core/ui';
import {IconExclamationCircle, IconLink} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {getGraduateCardItemActionSchema} from '@graduates/_lib/utils/graduate-card-item-actions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';

const GraduateCardActions = ({graduateCandidate}: {graduateCandidate: IGraduateCandidate}): React.ReactNode => {
	const t = useTranslations('graduates_search');
	const {linked_company: linkedCompany} = graduateCandidate || {};
	const actionsCardSchema = getGraduateCardItemActionSchema({candidateId: graduateCandidate._id, linkedCompany});
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();

	return (
		<Flex justify="flex-end" w="100%" gap="sm">
			{linkedCompany && (
				<Flex align="center" gap="xs" py="xs" px="sm" bg="primary.3" c="primary" bdrs="sm" w="fit-content">
					<IconLink size={18} stroke={2} />
					<Text>{t('link_to', {name: linkedCompany.company.company_name})}</Text>
					{!!linkedCompany?.note && (
						<Tooltip label={linkedCompany.note}>
							<IconExclamationCircle size={20} />
						</Tooltip>
					)}
				</Flex>
			)}
			<KbListPrimaryCardActionButtons
				actionsCardSchema={actionsCardSchema}
				isAllowedUserTypeToPerformAction={isAllowedUserTypeToPerformAction}
			/>
		</Flex>
	);
};

export default GraduateCardActions;
