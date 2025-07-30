import {useState} from 'react';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useRouter} from 'next/navigation';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {FieldValues} from 'react-hook-form';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';

export const useSubmitCompleteRegistration = (): {
	loading: boolean;
	error: Errors | null;
	clearError: () => void;
	submitStep: ({
		data
	}: {
		data: {
			step: string;
			generalInformation?: FieldValues;
			contactInformation?: FieldValues;
			visualInformation?: FieldValues;
		};
	}) => Promise<IEmployer | undefined>;
	redirectToCompletedRegistrationCheckPoint: () => void;
} => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const router = useRouter();

	const handleSubmitStep = async ({
		payload
	}: {
		payload: {
			step: string;
			generalInformation?: FieldValues;
			contactInformation?: FieldValues;
			visualInformation?: FieldValues;
		};
	}): Promise<IEmployer> => {
		return await kbFetch(
			API_LINKS.COMPLETE_REGISTRATION.replace('{step}', payload.step),
			{
				method: 'POST',
				payload: {
					...payload.generalInformation,
					...payload.contactInformation,
					...payload.visualInformation
				}
			}
		);
	};

	const submitStep = async ({
		data
	}: {
		data: {
			step: string;
			generalInformation?: FieldValues;
			contactInformation?: FieldValues;
			visualInformation?: FieldValues;
		};
	}): Promise<IEmployer | undefined> => {
		resetErrors();
		setLoading(true);
		try {
			return await handleSubmitStep({payload: data});
		} catch (error) {
			setErrors(error as Errors);

			return undefined;
		} finally {
			setLoading(false);
		}
	};

	const redirectToCompletedRegistrationCheckPoint = () => {
		router.push(ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT);
	};
	const clearError = () => {
		resetErrors();
	};

	return {
		clearError,
		loading,
		error,
		submitStep,
		redirectToCompletedRegistrationCheckPoint
	};
};
