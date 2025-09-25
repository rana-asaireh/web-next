import {Box, Flex, Tooltip, Typography} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {
	AccessRequestStatusEnum,
	IAdminAccessRequestsCardProps
} from '@settings/_lib/models/admin-access-requests.interface';
import {accessRequestStatus} from '@settings/_lib/constants/access-request-status';
import {useTranslations} from 'next-intl';
import React from 'react';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

export const AdminAccessRequestsCardAction = ({
	item,
	handleUpdateStatusClick
}: IAdminAccessRequestsCardProps): React.ReactElement => {
	const {status} = item || {};
	const t = useTranslations('access_requests');
	const {status: accessStatus, reason} = status || {};
	const isPending = accessStatus === AccessRequestStatusEnum.PENDING;

	return (
		<Flex gap="xs" justify="end">
			{accessStatus !== AccessRequestStatusEnum.PENDING ? (
				<Tooltip label={reason || ''}>
					<Typography c={accessRequestStatus[accessStatus]} fw={500}>
						{t(accessStatus)}
					</Typography>
				</Tooltip>
			) : (
				isPending && (
					<KbProtected
						{...ADMIN_SETTINGS_PERMISSIONS.canEditAccessRequestStatusItem()}
					>
						<Flex gap="sm">
							<Box>
								<KbButton
									schema={{
										label: t('reject'),
										variant: 'outline',
										color: 'danger',
										fullWidth: true
									}}
									onClick={() =>
										handleUpdateStatusClick({
											accessRequestItem: item,
											status: AccessRequestStatusEnum.REJECTED
										})
									}
								/>
							</Box>
							<Box>
								<KbButton
									schema={{
										label: t('accept'),
										variant: 'outline',
										color: 'success',
										fullWidth: true
									}}
									onClick={() =>
										handleUpdateStatusClick({
											accessRequestItem: item,
											status: AccessRequestStatusEnum.ACCEPTED
										})
									}
								/>
							</Box>
						</Flex>
					</KbProtected>
				)
			)}
		</Flex>
	);
};
