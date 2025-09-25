'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useAdminAccessRequests} from '@settings/_lib/hooks/use-admin-access-requests';
import React, {FC} from 'react';
import {AdminAccessRequestsCard} from '@settings/_lib/components/access-requests/admin-access-requests-card';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import DropdownStatusSearch from '@settings/_lib/components/dropdown-status-search/dropdown-status-search';
import {AdminAccessRequestsLoading} from '@settings/_lib/components/access-requests/admin-access-requests-loading';
import {
	AccessRequestStatusEnum,
	IAdminAccessRequestItem
} from '@settings/_lib/models/admin-access-requests.interface';
import {Grid} from '@mantine/core';
import {AcceptAccessRequest} from '@settings/_lib/components/access-requests/admin-access-requests-form/accept-access-request';
import {RejectAccessRequest} from '@settings/_lib/components/access-requests/admin-access-requests-form/reject-access-request';
import {getAccessStatusOptions} from '@settings/_lib/utils/request-access-schema';

export const AdminAccessRequestsList: FC = () => {
	const {
		isLoadingList,
		accessRequestsList,
		selectedStatus,
		isModalOpened,
		closeModal,
		onModalSuccess,
		handleUpdateStatusClick,
		selectedRequestItem
	} = useAdminAccessRequests();
	const {
		page,
		totalPages,
		totalDocs,
		docs: accessRequestsDocs
	} = accessRequestsList || {};
	const t = useTranslations('access_requests');
	const statusOptions = getAccessStatusOptions({t});

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoadingList}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				headerSecondaryChildren={
					<DropdownStatusSearch
						options={statusOptions}
						revalidateApiKey={
							ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_LIST
						}
						name="request_status"
						defaultSelectedValue="null"
					/>
				}
			>
				<Grid gutter="md">
					{isLoadingList ? (
						<AdminAccessRequestsLoading />
					) : (
						accessRequestsDocs?.map(
							(item: IAdminAccessRequestItem) => (
								<AdminAccessRequestsCard
									item={item}
									key={item._id}
									handleUpdateStatusClick={
										handleUpdateStatusClick
									}
								/>
							)
						)
					)}
				</Grid>
			</KbPrimaryListLayout>
			{selectedStatus === AccessRequestStatusEnum.ACCEPTED && (
				<AcceptAccessRequest
					opened={isModalOpened}
					onClose={closeModal}
					onSuccess={onModalSuccess}
					selectedRequestItem={selectedRequestItem}
					status={selectedStatus}
				/>
			)}
			{selectedStatus === AccessRequestStatusEnum.REJECTED && (
				<RejectAccessRequest
					opened={isModalOpened}
					onClose={closeModal}
					onSuccess={onModalSuccess}
					selectedRequestItem={selectedRequestItem}
					status={selectedStatus}
				/>
			)}
		</>
	);
};
