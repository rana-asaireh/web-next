import {useEffect, useState} from 'react';
import useError from '@hooks/use-error';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {
	HIRING_PROCESS_API_LINKS,
	JOBS_API_LINKS
} from '@jobs/_lib/constants/apis';
import {Errors} from '@core/models/error.class';
import {
	revalidateJobApplication,
	revalidateRatings
} from '@jobs/_lib/utils/hiring-process/hiring-process';
import {FieldValues, UseFormReset, UseFormSetValue} from 'react-hook-form';
import {IRatings} from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/ratings/models/rating';
import {showSuccessToast} from '@core/utils/notifications';
import {ITranslateFunction} from '@core/models/translation.interface';
import {revalidateByBaseApiKeys} from '@core/utils/swr';
import {IReturnUseRateApplication} from '@jobs/_lib/components/card-actions/models/rate-application.interface';

const useRateApplication = ({
	applicationId,
	setValue,
	reset,
	t
}: {
	applicationId: string;
	setValue: UseFormSetValue<FieldValues>;
	reset: UseFormReset<FieldValues>;
	t: ITranslateFunction;
}): IReturnUseRateApplication => {
	const [loading, setLoading] = useState(false);
	const [isEditRating, setIsEditRating] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const [openRateApplicationModal, setRateApplicationModal] = useState(false);
	const [rate, setRate] = useState(0);

	useEffect(() => {
		if (applicationId && openRateApplicationModal) {
			fetchAndSetRatings();
		}
	}, [applicationId, openRateApplicationModal]);

	const fetchAndSetRatings = (): void => {
		resetErrors();
		try {
			jbFetch<IRatings>(
				`${HIRING_PROCESS_API_LINKS.GET_RATINGS}?jobApplication=${applicationId}`
			).then((data) => {
				if (!data?.ratings?.length) return;
				const [firstRating] = data.ratings;
				setValue('comment', firstRating.comment);
				setRate(firstRating.rating);
				setIsEditRating(true);
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};
	const handleSubmitRateApplication = async ({
		rating,
		comment
	}: {
		rating: number;
		comment: string;
	}): Promise<void> => {
		const trimmedComment = comment?.trim();
		if (!trimmedComment) {
			setValue('comment', '');

			return;
		}
		resetErrors();
		setLoading(true);
		try {
			jbFetch(`${HIRING_PROCESS_API_LINKS.CREATE_RATING}`, {
				method: 'POST',
				payload: {
					comment,
					rating,
					jobApplication: applicationId
				}
			}).then(() => {
				const title = isEditRating
					? t('updated_successfully')
					: t('rated_successfully');
				const message = isEditRating
					? t('rating_updated_successfully')
					: t('rating_added_successfully');
				showSuccessToast({
					title,
					message
				});
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			revalidateJobApplication({
				applicationId
			});
			revalidateByBaseApiKeys({
				keysToRevalidate: [JOBS_API_LINKS.JOB_APPLICATIONS_LIST],
				revalidate: true
			});

			revalidateRatings({applicationId});
			toggleRateApplicationModal(false);
			setLoading(false);
		}
	};

	const toggleRateApplicationModal = (opened: boolean) => {
		setRateApplicationModal(opened);
		if (!opened) {
			resetErrors();
			reset();
		}
	};

	return {
		rate,
		setRate,
		loading,
		error,
		openRateApplicationModal,
		setRateApplicationModal: toggleRateApplicationModal,
		handleSubmitRateApplication
	};
};

export default useRateApplication;
