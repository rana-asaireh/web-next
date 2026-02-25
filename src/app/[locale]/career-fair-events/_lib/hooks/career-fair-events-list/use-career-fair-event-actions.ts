import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {ActionType, FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {revalidateByBaseApiKeys, revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {useTransition} from 'react';
import {useTranslations} from 'next-intl';
import {IClickDeleteButton, IUseCareerFairEventsActions} from '@career/_lib/models/career-fair-events.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

const useCareerFairEventActions = (): IUseCareerFairEventsActions => {
	const router = useRouter();
	const t = useTranslations('career_fair_events');
	const [isPending, startTransition] = useTransition();

	const careerFairEventsActions = ({id}: {id?: string}): FormActionHandlers => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(CAREER_FAIR_EVENTS_API_LINKS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(CAREER_FAIR_EVENTS_API_LINKS.UPDATE(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(CAREER_FAIR_EVENTS_API_LINKS.DELETE(id!, false), {
					method: 'DELETE',
					payload
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(CAREER_FAIR_EVENTS_API_LINKS.DELETE(id!, true), {
					method: 'DELETE',
					payload
				});
			}
		};
	};
	const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
		router.push(getRouteWithLocale({route: CAREER_FAIR_EVENTS_ROUTES.UPDATE.replace('[id]', item._id)}));
	};
	const successMessageMap: Record<ActionType, (name: string) => string> = {
		create: () => t('created_successfully'),
		update: () => t('updated_successfully'),
		delete: (value) => t('delete_value_success', {value}),
		restore: (value) => t('restore_value_success', {value})
	};

	const onClickDeleteButton = async ({actionType, item, redirectToListPage}: IClickDeleteButton) => {
		startTransition(async () => {
			const actions = careerFairEventsActions({id: item._id});
			await actions[actionType](item);
			showSuccessToast({
				message: successMessageMap[actionType](item?.name)!
			});
			if (redirectToListPage) {
				await revalidateByExactMatchApiKeys({
					keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL],
					revalidate: true
				});
				router.push(getRouteWithLocale({route: CAREER_FAIR_EVENTS_ROUTES.LIST}));
			} else {
				await revalidateByBaseApiKeys({
					keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL],
					revalidate: true
				});
			}
		});
	};

	const onClickCreateButton = () => {
		router.push(getRouteWithLocale({route: CAREER_FAIR_EVENTS_ROUTES.CREATE}));
	};
	const onClickViewDetailsButton = ({id}: {id: string}) => {
		router.push(getRouteWithLocale({route: CAREER_FAIR_EVENTS_ROUTES.DETAILS.replace('[id]', id)}));
	};

	return {
		careerFairEventsActions,
		onClickCreateButton,
		onClickDeleteButton,
		onClickEditButton,
		successMessageMap,
		onClickViewDetailsButton,
		isLoading: isPending
	};
};

export default useCareerFairEventActions;
