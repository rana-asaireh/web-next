import {
	INotification,
	IUseNotificationsListResponse
} from '@notifications/_lib/models/notifications.interface';
import {NOTIFICATIONS_APIS} from '@notifications/_lib/constants/apis';
import {kbFetch} from '@bloovo/web-core/utils';
import useInfiniteScrollData from '@core-adapter/_lib/hooks/use-infinite-scroll-data';

const useNotificationsList = ({
	revalidateUnseenCounter
}: {
	revalidateUnseenCounter: () => void;
}): IUseNotificationsListResponse => {
	const {
		collectionDataPages,
		isLoadingPaginatedData,
		isInitialLoading,
		loadMoreData,
		mutateCache
	} = useInfiniteScrollData<INotification>({
		api: `${NOTIFICATIONS_APIS.USER_NOTIFICATIONS}?limit=20`,
		swrOptions: {
			revalidateOnMount: true
		},
		isPageCollection: true
	});

	const hasNotifications = (collectionDataPages?.[0]?.docs?.length ?? 0) > 0;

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
		} finally {
			revalidateUnseenCounter();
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
		const updatedPaginatedData = [...collectionDataPages];
		const pageToUpdate = updatedPaginatedData[parentIndex];

		if (!pageToUpdate.docs[itemIndex]) return;

		const updatedDocs = [...pageToUpdate.docs];
		updatedDocs[itemIndex] = {
			...updatedDocs[itemIndex],
			seen: true
		};

		updatedPaginatedData[parentIndex] = {
			...pageToUpdate,
			docs: updatedDocs
		};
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
					seen: true
				}))
			};
		});
		// Update the SWR cache
		mutateCache({newData: updatedPaginatedData});
	};

	const markAllNotificationsAsRead = async () => {
		try {
			await kbFetch(`${NOTIFICATIONS_APIS.READ_ALL_NOTIFICATIONS}`, {
				method: 'PUT'
			});
		} finally {
			revalidateUnseenCounter();
			revalidateAllAsRead();
		}
	};

	return {
		notificationsDocs: collectionDataPages,
		isLoadingNotification: isInitialLoading,
		isLoadingPaginatedData,
		readNotification,
		markAllNotificationsAsRead,
		loadMoreData,
		hasNotifications
	};
};

export default useNotificationsList;
