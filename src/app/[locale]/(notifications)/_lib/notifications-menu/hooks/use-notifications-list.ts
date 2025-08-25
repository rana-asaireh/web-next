import {
	INotification,
	IUseNotificationsListResponse
} from '@notifications/_lib/models/notifications.interface';
import {NOTIFICATIONS_APIS} from '@notifications/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {kbFetch} from '@bloovo/web-core/utils';
import useInfiniteScrollData from '@core-adapter/_lib/hooks/use-infinite-scroll-data';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {useLocale} from 'next-intl';

const useNotificationsList = (): IUseNotificationsListResponse => {
	const locale = useLocale().toLocaleUpperCase() as LanguagesAbbreviations;
	const {
		collectionDataPages,
		isLoadingPaginatedData,
		isInitialLoading,
		loadMoreData,
		mutateCache
	} = useInfiniteScrollData<INotification>({
		api: `${NOTIFICATIONS_APIS.USER_NOTIFICATIONS}?limit=20&lang=${locale}`,
		httpOptions: {method: 'GET'},
		swrOptions: {
			revalidateOnMount: true
		},
		isPageCollection: true
	});

	const readNotification = async ({
		notificationId,
		itemIndex,
		parentIndex
	}: {
		notificationId: string;
		itemIndex: number;
		parentIndex: number;
	}) => {
		try {
			await kbFetch(
				`${NOTIFICATIONS_APIS.READ_NOTIFICATIONS(notificationId)}`,
				{
					method: 'PUT'
				}
			);
			await revalidateCountNotificationApi();
		} finally {
			revalidateIsReadData({itemIndex, parentIndex});
		}
	};

	const revalidateIsReadData = ({
		itemIndex,
		parentIndex
	}: {
		itemIndex: number;
		parentIndex: number;
	}) => {
		if (!collectionDataPages || !collectionDataPages[parentIndex]) return;

		// Create a new copy of the entire collectionDataPages array
		const updatedPaginatedData = [...collectionDataPages];

		// Update the specific notification in the specific page
		const updatedPage = {
			...updatedPaginatedData[parentIndex],
			docs: [...updatedPaginatedData[parentIndex].docs]
		};

		// Update the specific notification
		updatedPage.docs[itemIndex] = {
			...updatedPage.docs[itemIndex],
			isRead: true
		};

		// Replace the page in the array
		updatedPaginatedData[parentIndex] = updatedPage;

		// Update the SWR cache for infinite loading
		mutateCache({newData: updatedPaginatedData});
	};
	const revalidateAllAsRead = () => {
		if (!collectionDataPages) return;

		// Map through all pages
		const updatedPaginatedData = collectionDataPages.map((page) => {
			return {
				...page,
				docs: page.docs.map((item) => ({
					...item,
					isRead: true
				}))
			};
		});
		// Update the SWR cache
		mutateCache({newData: updatedPaginatedData});
	};

	const markAllNotificationsAsRead = async () => {
		try {
			await kbFetch(`${NOTIFICATIONS_APIS.READ_ALL_NOTIFICATIONS}`, {
				method: 'PATCH'
			});
			await revalidateCountNotificationApi();
		} finally {
			revalidateAllAsRead();
		}
	};
	const revalidateCountNotificationApi = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [NOTIFICATIONS_APIS.UNREAD_NOTIFICATIONS],
			revalidate: true
		});
	};

	return {
		notificationsDocs: collectionDataPages,
		isLoadingNotification: isInitialLoading,
		isLoadingPaginatedData,
		readNotification,
		markAllNotificationsAsRead,
		loadMoreData
	};
};

export default useNotificationsList;
