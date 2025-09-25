import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ADMIN_ACCESS_REQUESTS_API} from '../constants/api';
import {
	AccessRequestStatusEnum,
	IAdminAccessRequestItem,
	IAdminAccessRequestList,
	IAdminAccessRequestsReturn
} from '../models/admin-access-requests.interface';
import {generateAccessRequestStatusList} from '@settings/_lib/utils/access-request';
import {mutate} from 'swr';

export const useAdminAccessRequests = (): IAdminAccessRequestsReturn => {
	const t = useTranslations('access_requests');
	const searchParams = useSearchParams();
	const [selectedRequest, setSelectedRequest] =
		useState<IAdminAccessRequestItem | null>(null);
	const [selectedStatus, setSelectedStatus] =
		useState<AccessRequestStatusEnum | null>(null);
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);
	const queryParams = new URLSearchParams(searchParams);
	const queryString = searchParams.toString();
	const requestStatus = queryParams.get('request_status') || '';
	const {data: accessRequestsList, isLoading} =
		useKbFetch<IAdminAccessRequestList>({
			url: `${ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_LIST}?${queryString}`
		});
	const statusOptions = generateAccessRequestStatusList({t});
	const handleUpdateStatusClick = (
		status: AccessRequestStatusEnum,
		adminAccessRequest: IAdminAccessRequestItem
	) => {
		setSelectedRequest(adminAccessRequest);
		setSelectedStatus(status);
		openModal();
	};

	const onModalSuccess = async () => {
		await mutate(`${ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_LIST}`);
		closeModal();
	};

	return {
		isLoading,
		accessRequestsList,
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
