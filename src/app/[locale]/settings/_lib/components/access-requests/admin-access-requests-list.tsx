'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useAdminAccessRequests} from '@settings/_lib/hooks/use-admin-access-requests';
import React, {FC} from 'react';
import {AdminAccessRequestsCard} from '@settings/_lib/components/access-requests/admin-access-requests-card';
import {ADMIN_ACCESS_REQUESTS_API} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {
	AccessRequestStatusEnum,
	IAdminAccessRequestItem
} from '@settings/_lib/models/admin-access-requests.interface';
import {SimpleGrid} from '@mantine/core';
import {AcceptAccessRequestModal} from '@settings/_lib/components/access-requests/admin-access-requests-modal/accept-access-request-modal';
import {RejectAccessRequestModal} from '@settings/_lib/components/access-requests/admin-access-requests-modal/reject-access-request-modal';
import {getAccessStatusOptions} from '@settings/_lib/utils/request-access-schema';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {KbListSecondaryCardLoading} from '@bloovo/web-core/ui';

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
						searchable={false}
						defaultSelectedValue=""
					/>
				}
				searchResetConfig={{keepQueryParams: ['status', 'term']}}
			>
				{isLoadingList ? (
					<KbListSecondaryCardLoading span={{sm: 12, lg: 6}} />
				) : (
					<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
						{accessRequestsDocs?.map(
							(item: IAdminAccessRequestItem) => (
								<AdminAccessRequestsCard
									item={item}
									key={item._id}
									handleUpdateStatusClick={
										handleUpdateStatusClick
									}
								/>
							)
						)}
					</SimpleGrid>
				)}
			</KbPrimaryListLayout>
			{selectedStatus === AccessRequestStatusEnum.ACCEPTED && (
				<AcceptAccessRequestModal
					opened={isModalOpened}
					onClose={closeModal}
					onSuccess={onModalSuccess}
					selectedRequestItem={selectedRequestItem}
				/>
			)}
			{selectedStatus === AccessRequestStatusEnum.REJECTED && (
				<RejectAccessRequestModal
					opened={isModalOpened}
					onClose={closeModal}
					onSuccess={onModalSuccess}
					selectedRequestItem={selectedRequestItem}
				/>
			)}
		</>
	);
};
