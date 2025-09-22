'use client';

import {useMemo, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';

import {useDisclosure} from '@mantine/hooks';

// import {ADMIN_ROLES} from '@bloovo/web-core/constants';
// import {useCurrentUserContext} from '@bloovo/web-core/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ADMIN_ACCESS_REQUESTS_API} from '../constants/api';

import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	EAccessRequestStatus,
	IAdminAccessRequestItem,
	IAdminAccessRequestList
} from '../models/admin-access-requests.interface';

export const useAdminAccessRequests = (): {
	isLoading: boolean;
	accessRequestsList: IAdminAccessRequestList | undefined;
	canUpdateStatus: boolean;
	page: number;
	requestStatus: string;
	statusOptions: {value: EAccessRequestStatus; label: string}[];
	handleUpdateStatusClick: (
		status: EAccessRequestStatus,
		adminAccessRequest: IAdminAccessRequestItem
	) => void;
	isModalOpened: boolean;
	closeModal: () => void;
	onModalSuccess: () => void;
	selectedRequest: IAdminAccessRequestItem | null;
	selectedStatus: EAccessRequestStatus | null;
} => {
	const t = useTranslations('access_requests');

	const searchParams = useSearchParams();
	// const {hasPermission} = useCurrentUserContext();

	const [selectedRequest, setSelectedRequest] =
		useState<IAdminAccessRequestItem | null>(null);
	const [selectedStatus, setSelectedStatus] =
		useState<EAccessRequestStatus | null>(null);

	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);

	// const canUpdateStatus = hasPermission({
	// 	requiredPermissions: [ADMIN_ROLES.ADMIN_ACCESS_REQUEST_UPDATE_STATUS]
	// });

	const queryParams = new URLSearchParams(searchParams);
	const queryString = searchParams.toString();
	const page = queryParams.get('page') || '1';
	const requestStatus = queryParams.get('request_status') || '';
	const adminAccessRequestsApi = `${ADMIN_ACCESS_REQUESTS_API.LIST}?${queryString}`;
	const {data: accessRequestsList, isLoading} =
		useKbFetch<IAdminAccessRequestList>({
			url: adminAccessRequestsApi
		});
	const statusOptions = useMemo(
		() =>
			Object.values(EAccessRequestStatus).map((status) => ({
				value: status,
				label: t(status)
			})),
		[t]
	);

	const handleUpdateStatusClick = (
		status: EAccessRequestStatus,
		adminAccessRequest: IAdminAccessRequestItem
	) => {
		setSelectedRequest(adminAccessRequest);
		setSelectedStatus(status);
		openModal();
	};

	const onModalSuccess = async () => {
		await revalidateAdminAccessRequestsData();
		closeModal();
	};
	const revalidateAdminAccessRequestsData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [ADMIN_ACCESS_REQUESTS_API.LIST],
			revalidate: true
		});
	};

	return {
		isLoading,
		accessRequestsList,
		canUpdateStatus: true,
		page: +page,
		requestStatus,
		statusOptions,
		handleUpdateStatusClick,
		isModalOpened,
		closeModal,
		onModalSuccess,
		selectedRequest,
		selectedStatus
	};
};
