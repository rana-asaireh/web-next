import {useState} from 'react';
import {
	HIRING_PROCESS_API_LINKS,
	JOBS_API_LINKS
} from '@jobs/_lib/constants/apis';
import {
	revalidateJobApplication,
	revalidateRatings
} from '@jobs/_lib/utils/hiring-process/hiring-process';
import {FieldValues, UseFormReset, UseFormSetValue} from 'react-hook-form';
import {IReturnUseRateApplication} from '@jobs/_lib/components/card-actions/models/rate-application.interface';
import {useError} from '@bloovo/web-core/hooks';
import {ITranslateFunction, Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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
	const [isEditRating] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const [openRateApplicationModal, setRateApplicationModal] = useState(false);
	const [rate, setRate] = useState(0);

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
			kbFetch(`${HIRING_PROCESS_API_LINKS.CREATE_RATING}`, {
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
		loading,
		error,
		openRateApplicationModal,
		setRate,
		setRateApplicationModal: toggleRateApplicationModal,
		handleSubmitRateApplication
	};
};

export default useRateApplication;
