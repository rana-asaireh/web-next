import {useState} from 'react';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';

import {ROUTES} from '../constants/constants';
import {useRouter} from 'next/navigation';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {FieldValues} from 'react-hook-form';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';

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
		return await jbFetch(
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
