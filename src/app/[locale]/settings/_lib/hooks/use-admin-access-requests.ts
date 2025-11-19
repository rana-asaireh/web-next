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
	IAdminAccessRequestsReturn,
	IUpdateStatus
} from '../models/admin-access-requests.interface';
import {generateAccessRequestStatusList} from '@settings/_lib/utils/access-request';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const useAdminAccessRequests = (): IAdminAccessRequestsReturn => {
	const t = useTranslations('access_requests');
	const searchParams = useSearchParams();
	const [selectedRequestItem, setSelectedRequestItem] =
		useState<IAdminAccessRequestItem | null>(null);
	const [selectedStatus, setSelectedStatus] =
		useState<AccessRequestStatusEnum | null>(null);
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);
	const queryParams = new URLSearchParams(searchParams);
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();
	const requestStatus = queryParams.get('request_status') || '';
	const {data: accessRequestsList, isLoading: isLoadingList} =
		useKbFetch<IAdminAccessRequestList>({
			url: `${ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_LIST}?${queryString}`
		});
	const statusOptions = generateAccessRequestStatusList({t});
	const handleUpdateStatusClick = ({
		status,
		accessRequestItem
	}: IUpdateStatus) => {
		setSelectedRequestItem(accessRequestItem);
		setSelectedStatus(status);
		openModal();
	};

	const onModalSuccess = async () => {
		const queryParams = queryString ? '?' + queryString : '';
		await revalidateByBaseApiKeys({
			keysToRevalidate: [
				`${ADMIN_ACCESS_REQUESTS_API.ACCESS_REQUESTS_LIST}${queryParams}`
			],
			revalidate: true
		});
		closeModal();
	};

	return {
		isLoadingList,
		accessRequestsList,
		requestStatus,
		statusOptions,
		handleUpdateStatusClick,
		isModalOpened,
		closeModal,
		onModalSuccess,
		selectedRequestItem,
		selectedStatus
	};
};
