import {useEffect, useMemo, useState} from 'react';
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

export const useCareerFairEventForm = ({
	careerFairEventData
}: {
	careerFairEventData?: ICareerFairEvent;
}): IUseCareerFairEventsFormReturn => {
	const t = useTranslations('career_fair_events');
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const {careerFairEventsActions} = useCareerFairEventActions();
	const [isLoading, setIsLoading] = useState(false);
	const isEditMode = Boolean(careerFairEventData?._id);
	const baseDate = isEditMode ? careerFairEventData?.start_date : undefined;
	const locale = useLocale();
	const careerFairEventFormFirstColSchema = CareerFairEventFormFirstColSchema({
		t,
		baseDate,
		locale: locale as LanguagesAbbreviations
	});
	const careerFairEventFormSecondColSchema = CareerFairEventFormSecondColSchema({t});
	const allCareerFairEventFormSchema = [...careerFairEventFormFirstColSchema, ...careerFairEventFormSecondColSchema];

	const defaultFormValues = useMemo(() => {
		return careerFairEventData
			? {
					...careerFairEventData,
					active: `${careerFairEventData.active}`
				}
			: {};
	}, [careerFairEventData]);
	const methods = useZodForm<ICareerFairEvent>({
		inputSchema: allCareerFairEventFormSchema,
		validateDependencyFields: true
	});

	useEffect(() => {
		if (careerFairEventData) {
			methods.reset(defaultFormValues);
		}
	}, [careerFairEventData]);

	const handleSubmit = async ({formValues}: {formValues: ICareerFairEvent}) => {
		resetErrors();
		setIsLoading(true);
		try {
			const actions = careerFairEventsActions({id: careerFairEventData?._id});
			const actionType = isEditMode ? 'update' : 'create';
			const payload = {
				...formValues,
				start_date: dayjs(formValues.start_date).format('YYYY-MM-DD'),
				end_date: dayjs(formValues.end_date).format('YYYY-MM-DD')
			};
			await actions[actionType](payload);

			const successMessageKey = isEditMode ? 'updated_successfully' : 'created_successfully';
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CAREER_FAIR_EVENTS_API_LINKS.GET_ALL],
				revalidate: true
			});
			redirectToPreviousRoute({defaultRoute: CAREER_FAIR_EVENTS_ROUTES.LIST});
			showSuccessToast({
				message: t(successMessageKey)
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	return {
		isLoading,
		handleSubmit,
		methods,
		careerFairEventFormFirstColSchema,
		careerFairEventFormSecondColSchema
	};
};
