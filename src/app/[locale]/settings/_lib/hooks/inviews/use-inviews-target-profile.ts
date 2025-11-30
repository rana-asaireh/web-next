import {useRouter} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import {
	IInviewsTargetProfiles,
	IUseInviewsTargetProfileReturn
} from '@settings/_lib/models/inviews.interface';
import {
	convertSearchParamsToQueryString,
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {INVIEWS_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ITranslateFunction} from '@bloovo/web-core/models';

const useInviewsTargetProfile = ({
	searchParams,
	t
}: {
	searchParams: Record<string, string | string[]>;
	t: ITranslateFunction;
}): IUseInviewsTargetProfileReturn => {
	const router = useRouter();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const apiUrl = `${INVIEWS_API_LINKS.GET_INVIEWS_TARGET_PROFILES}${queryString || '?page=1'}`;

	const {data, isLoading} = useKbFetch<IInviewsTargetProfiles>({
		url: apiUrl
	});

	const targetProfiles = data?.docs || [];

	const onClickAddButton = () => {
		router.push(
			getRouteWithLocale({
				route: INVIEWS_SETTINGS_ROUTES.ADD_INVIEWS_TARGET_PROFILE
			})
		);
	};

	const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
		router.push(
			getRouteWithLocale({
				route: INVIEWS_SETTINGS_ROUTES.EDIT_INVIEWS_TARGET_PROFILE.replace(
					'[targetProfileId]',
					item._id
				)
			})
		);
	};

	const onClickDeleteButton = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}): Promise<void> => {
		const isRestore = actionType === 'restore';
		try {
			await kbFetch(
				`${INVIEWS_API_LINKS.DELETE_INVIEWS_TARGET_PROFILE({
					targetProfileId: item._id
				})}?restore=${isRestore}`,
				{method: 'DELETE'}
			);
			showSuccessToast({
				message: t(
					isRestore
						? 'restore_value_success'
						: 'delete_value_success',
					{value: item.name}
				)
			});
		} catch (error) {
			showDangerToast({message: (error as Error).message});
		} finally {
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					INVIEWS_API_LINKS.GET_INVIEWS_TARGET_PROFILES
				]
			});
		}
	};

	return {
		isLoading,
		targetProfiles,
		data,
		apiUrl,
		onClickAddButton,
		onClickEditButton,
		onClickDeleteButton
	};
};

export default useInviewsTargetProfile;
