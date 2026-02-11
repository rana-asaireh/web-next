import {handleRouting} from '@auth/_lib/utils/routes-management';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {ActionType, FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {IUseCareerFairEventsActions} from '@career/_lib/models/career-fair-events.interface';

const useCareerFairEventActions = (): IUseCareerFairEventsActions => {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const t = useTranslations('career_fair_events');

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
		handleRouting({
			targetUrl: CAREER_FAIR_EVENTS_ROUTES.UPDATE.replace('[id]', item._id),
			router
		});
	};
	const successMessageMap: Partial<Record<ActionType, ({value}: {value: string}) => string>> = {
		delete: ({value}: {value: string}) => t('delete_value_success', {value}),
		restore: ({value}: {value: string}) => t('restore_value_success', {value})
	};

	const onClickDeleteButton = async ({actionType, item}: {actionType: string; item: IKbListCardItem}) => {
		try {
			setIsLoading(true);
			const actions = careerFairEventsActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL]
			});
			showSuccessToast({
				message: successMessageMap[actionType as keyof typeof successMessageMap]!({value: item.name})
			});
		} finally {
			setIsLoading(false);
		}
	};

	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: CAREER_FAIR_EVENTS_ROUTES.CREATE,
			router
		});
	};
	const onClickViewDetailsButton = ({id}: {id: string}) => {
		handleRouting({
			withLocale: false,
			targetUrl: CAREER_FAIR_EVENTS_ROUTES.DETAILS.replace('[id]', id),
			router
		});
	};

	return {
		careerFairEventsActions,
		onClickCreateButton,
		onClickDeleteButton,
		onClickEditButton,
		onClickViewDetailsButton,
		isLoading
	};
};

export default useCareerFairEventActions;
