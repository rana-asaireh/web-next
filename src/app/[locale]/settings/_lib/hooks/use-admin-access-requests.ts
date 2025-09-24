import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ADMIN_ACCESS_REQUESTS_API} from '../constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	EAccessRequestStatus,
	IAdminAccessRequestItem,
	IAdminAccessRequestList,
	IAdminAccessRequestsReturn
} from '../models/admin-access-requests.interface';
import {generateAccessRequestStatusList} from '@settings/_lib/utils/generate-access-request-status-list';

export const useAdminAccessRequests = (): IAdminAccessRequestsReturn => {
	const t = useTranslations('access_requests');
	const searchParams = useSearchParams();
	const [selectedRequest, setSelectedRequest] =
		useState<IAdminAccessRequestItem | null>(null);
	const [selectedStatus, setSelectedStatus] =
		useState<EAccessRequestStatus | null>(null);
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);
	const queryParams = new URLSearchParams(searchParams);
	const queryString = searchParams.toString();
	const page = +(queryParams.get('page') ?? 1);
	const requestStatus = queryParams.get('request_status') || '';
	const {data: accessRequestsList, isLoading} =
		useKbFetch<IAdminAccessRequestList>({
			url: `${ADMIN_ACCESS_REQUESTS_API.LIST}?${queryString}`
		});
	const statusOptions = generateAccessRequestStatusList({t});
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
		page,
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
