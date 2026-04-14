'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {KbProtected} from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useTranslations} from 'next-intl';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {useRouter} from 'next/navigation';
import {useCurrentUserContext} from '@providers/current-user-provider';

export const BenefitsAndDeductionsHeader = (): React.ReactElement => {
	const t = useTranslations('benefits_and_deductions');
	const {userFullData: user} = useCurrentUserContext();
	const router = useRouter();
	const handleNavigateToCreate = (): void => {
		handleRouting({
			targetUrl: BENEFITS_AND_DEDUCTIONS_ROUTES.CREATE,
			router
		});
	};

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch revalidateApiKey={BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL} />
			</Box>
			<KbProtected {...BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canCreateBenefitsAndDeductionsPage({user})}>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
				>
					<KbButton
						schema={{
							label: t('create_new'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleNavigateToCreate}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
