import {useEffect} from 'react';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {Errors, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {useLocale, useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ICareerFairEvent, IUseCareerFairEventsFormReturn} from '@career/_lib/models/career-fair-events.interface';
import useCareerFairEventActions from '@career/_lib/hooks/career-fair-events-list/use-career-fair-event-actions';
import {CAREER_FAIR_EVENTS_API_LINKS} from '@career/_lib/constants/apis';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {
	CareerFairEventFormFirstColSchema,
	CareerFairEventFormSecondColSchema
} from '@career/_lib/utils/career-fair-events-schema';
import dayjs from 'dayjs';
import {ActionType} from '@core-adapter/_lib/model/form.type';

export const useCareerFairEventForm = ({
	careerFairEventData
}: {
	careerFairEventData?: ICareerFairEvent;
}): IUseCareerFairEventsFormReturn => {
	const t = useTranslations('career_fair_events');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const {careerFairEventsActions, successMessageMap} = useCareerFairEventActions();
	const isEditMode = !!careerFairEventData?._id;
	const baseDate = isEditMode ? careerFairEventData?.start_date : undefined;
	const locale = useLocale();
	const careerFairEventFormFirstColSchema = CareerFairEventFormFirstColSchema({
		t,
		baseDate,
		locale: locale as LanguagesAbbreviations
	});
	const careerFairEventFormSecondColSchema = CareerFairEventFormSecondColSchema({t});
	const allCareerFairEventFormSchema = [...careerFairEventFormFirstColSchema, ...careerFairEventFormSecondColSchema];

	const defaultFormValues = careerFairEventData
		? {
				...careerFairEventData,
				active: `${careerFairEventData.active}`
			}
		: {};

	const methods = useZodForm<ICareerFairEvent>({
		inputSchema: allCareerFairEventFormSchema,
		validateDependencyFields: true
	});

	useEffect(() => {
		if (careerFairEventData) {
			methods.reset(defaultFormValues);
		}
	}, [careerFairEventData]);

	const handleSubmit = async ({formValues, actionType}: {formValues: ICareerFairEvent; actionType: ActionType}) => {
		resetErrors();
		try {
			const actions = careerFairEventsActions({id: careerFairEventData?._id});
			const payload = {
				...formValues,
				start_date: dayjs(formValues.start_date).format('YYYY-MM-DD'),
				end_date: dayjs(formValues.end_date).format('YYYY-MM-DD')
			};
			await actions[actionType](payload);

			await revalidateByBaseApiKeys({
				keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL],
				revalidate: true
			});
			redirectToPreviousRoute({defaultRoute: CAREER_FAIR_EVENTS_ROUTES.LIST});
			showSuccessToast({
				message: successMessageMap[actionType](payload?.name)
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		handleSubmit,
		methods,
		careerFairEventFormFirstColSchema,
		careerFairEventFormSecondColSchema
	};
};
