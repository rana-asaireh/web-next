'use client';

import KbPrimaryListLayout from '@/app/[locale]/(theme)/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useAdminAccessRequests} from '@/app/[locale]/settings/_lib/hooks/use-admin-access-requests';
import React, {FC} from 'react';
import {AdminAccessRequestsCard} from '@settings/admin-access-requests/_lib/components/admin-access-requests-card/admin-access-requests-card';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {SkeletonCard} from '@settings/admin-access-requests/_lib/components/admin-access-requests-card/skeleton-card';
import {
	EAccessRequestStatus,
	IAdminAccessRequestItem
} from '@settings/_lib/models/admin-access-requests.interface';
import {Grid} from '@mantine/core';
import {AcceptAccessRequest} from '@settings/admin-access-requests/_lib/components/update-access-request-status-modal/accept-access-request';
import {RejectAccessRequest} from '@settings/admin-access-requests/_lib/components/update-access-request-status-modal/reject-access-request';
import {getAccessStatusOptions} from '@settings/_lib/utils/accsess-request-status';

export const AdminAccessRequestsList: FC = () => {
	const {
		isLoading,
		accessRequestsList,
		page,
		selectedStatus,
		isModalOpened,
		closeModal,
		onModalSuccess,
		selectedRequest,
		handleUpdateStatusClick,
		canUpdateStatus
	} = useAdminAccessRequests();
	const t = useTranslations('access_requests');
	const statusOptions = getAccessStatusOptions({t});

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={accessRequestsList?.totalPages}
				totalDocs={accessRequestsList?.totalDocs}
				headerSecondaryChildren={
					<DropdownStatusSearch
						options={statusOptions}
						revalidateApiKey={ADMIN_ACCESS_REQUESTS_API.LIST}
						name={'request_status'}
						defaultSelectedValue={'all'}
					/>
				}
			>
				<Grid gutter="md">
					{isLoading ? (
						<SkeletonCard />
					) : (
						accessRequestsList?.docs.map(
							(item: IAdminAccessRequestItem) => (
								<AdminAccessRequestsCard
									item={item}
									key={item._id}
									handleUpdateStatusClick={
										handleUpdateStatusClick
									}
									canUpdateStatus={canUpdateStatus}
								/>
							)
						)
					)}
				</Grid>
			</KbPrimaryListLayout>
			{selectedStatus === EAccessRequestStatus.ACCEPTED && (
				<AcceptAccessRequest
					opened={isModalOpened}
					onClose={closeModal}
					onSuccess={onModalSuccess}
					adminAccessRequest={selectedRequest}
					status={selectedStatus}
				/>
			)}
			{selectedStatus === EAccessRequestStatus.REJECTED && (
				<RejectAccessRequest
					opened={isModalOpened}
					onClose={closeModal}
					onSuccess={onModalSuccess}
					adminAccessRequest={selectedRequest}
					status={selectedStatus}
				/>
			)}
		</>
	);
};
