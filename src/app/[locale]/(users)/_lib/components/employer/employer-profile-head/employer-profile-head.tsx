'use client';

import React, {ReactElement} from 'react';
import {Flex, Title, Grid, GridCol} from '@mantine/core';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/constants';
import JbLink from '@core/ui/components/jb-link/jb-link';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const EmployerProfileHead = (): ReactElement => {
	const t = useTranslations('employer');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const editProfileButtonSchema: IJbButton = {
		label: t('edit_profile'),
		fullWidth: false
	};
	const hasEditProfilePermission =
		hasPermission({
			requiredPermissions: [
				USER_PERMISSIONS.VIEW_COMPANY_PROFILE,
				USER_PERMISSIONS.EDIT_COMPANY_PROFILE
			]
		}) ||
		isAllowedUserTypeToPerformAction({
			userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
		});

	return (
		<Grid mb="sm">
			<GridCol>
				{/* <JbCreditsBar
					title={t('active_subscriptions')}
					description={t(
						'available_credits_for_candidate_search_feature'
					)}
				/> */}
			</GridCol>
			<GridCol span={6}>
				<Title order={3} px="xs">
					{t('company_profile')}
				</Title>
			</GridCol>
			{hasEditProfilePermission && (
				<GridCol span={3} offset={3}>
					<Flex justify="flex-end" px="xs">
						<JbLink href={ROUTES.EMPLOYER_EDIT_PROFILE}>
							<JbButton schema={editProfileButtonSchema} />
						</JbLink>
					</Flex>
				</GridCol>
			)}
		</Grid>
	);
};

export default EmployerProfileHead;
