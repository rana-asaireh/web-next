import {useEffect, useState} from 'react';
import {useDebouncedValue} from '@mantine/hooks';
import {useWatch} from 'react-hook-form';
import {kbFetch} from '@bloovo/web-core/utils';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseConvertInternalCandidateToAdminParams} from '@users/_lib/models/admin-users-list.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

/**
 * Detects if an email belongs to an internal candidate and enables conversion to admin user.
 *
 * This hook monitors the email field and checks (with debouncing) whether the entered
 * email corresponds to an internal candidate. If so, it automatically enables the
 * "convert internal candidate" option in the form.
 *
 * The check only runs when the website settings allow internal candidate conversion.
 *
 * @param options - The hook options
 * @param options.methods - React Hook Form methods instance
 * @returns Object containing isInternalCandidate flag indicating if current email is an internal candidate.
 */
export const useConvertInternalCandidateToAdmin = ({
	methods
}: IUseConvertInternalCandidateToAdminParams): {
	isInternalCandidate: boolean;
} => {
	// Tracks whether the current email belongs to an internal candidate
	const [isInternalCandidate, setIsInternalCandidate] = useState(false);
	const {settings: websiteSettings} = useWebsiteSettings();

	// Watch email field and debounce to avoid excessive API calls
	const emailValue = useWatch({control: methods.control, name: 'email'});
	const [debouncedEmail] = useDebouncedValue(emailValue, 400);

	/**
	 * Calls the API to check if the email belongs to an internal candidate.
	 * @param options.email - The email address to check
	 * @returns Whether the email belongs to an internal candidate
	 */
	const checkIfCurrentAdminEmailForInternalCandidate = async ({email}: {email: string}) => {
		const {is_internal_candidate} = await kbFetch<{
			is_internal_candidate: boolean;
		}>(ADMIN_USERS_APIS.IS_INTERNAL_CANDIDATE, {
			method: 'POST',
			payload: {email}
		});

		return is_internal_candidate;
	};

	/**
	 * Checks and updates the internal candidate state.
	 * Auto-enables the conversion checkbox if the email is an internal candidate.
	 * @param options.cancelled - Whether the request was cancelled (cleanup)
	 * @param options.email - The email address to check
	 */
	const enableConvertInternalCandidateToAdmin = async ({cancelled, email}: {cancelled: boolean; email: string}) => {
		const isInternalCandidate = await checkIfCurrentAdminEmailForInternalCandidate({email});
		// Skip state update if effect was cleaned up
		if (cancelled) return;
		setIsInternalCandidate(!!isInternalCandidate);
		// Auto-check the conversion option for internal candidates
		if (isInternalCandidate) {
			methods.setValue('convert_internal_candidate', ['convert_internal_candidate'], {
				shouldValidate: false
			});
		}
	};

	/**
	 * Guards the internal candidate check based on website settings.
	 * Only proceeds if internal data hub or internal candidates as admin is enabled.
	 * @param email - The email address to check
	 * @param isCancelled - Cancellation flag for cleanup
	 */
	const checkInternalCandidateConversion = (email: string, isCancelled: boolean) => {
		const canCheck = websiteSettings?.enable_internal_data_hub || websiteSettings?.internal_candidates_as_admin_users;
		if (!canCheck) return;
		enableConvertInternalCandidateToAdmin({
			cancelled: isCancelled,
			email
		});
	};

	// Trigger internal candidate check when debounced email changes
	useEffect(() => {
		if (!debouncedEmail) return;
		let cancelled = false;
		checkInternalCandidateConversion(debouncedEmail, cancelled);

		return () => {
			cancelled = true;
		};
	}, [debouncedEmail, websiteSettings?.enable_internal_data_hub, websiteSettings?.internal_candidates_as_admin_users, methods]);

	return {isInternalCandidate};
};
