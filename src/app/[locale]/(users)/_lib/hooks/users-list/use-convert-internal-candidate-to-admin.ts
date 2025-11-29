import {useEffect, useState} from 'react';
import {useDebouncedValue} from '@mantine/hooks';
import {useWatch} from 'react-hook-form';
import {kbFetch} from '@bloovo/web-core/utils';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseConvertInternalCandidateToAdminParams} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useConvertInternalCandidateToAdmin = ({
	methods
}: IUseConvertInternalCandidateToAdminParams): {
	isInternalCandidate: boolean;
} => {
	const [isInternalCandidate, setIsInternalCandidate] = useState(false);
	const {settings: websiteSettings} = useWebsiteSettings();
	const emailValue = useWatch({control: methods.control, name: 'email'});
	const [debouncedEmail] = useDebouncedValue(emailValue, 400);
	const checkIfCurrentAdminEmailForInternalCandidate = async ({email}: {email: string}) => {
		const {is_internal_candidate} = await kbFetch<{
			is_internal_candidate: boolean;
		}>(ADMIN_USERS_APIS.IS_INTERNAL_CANDIDATE, {
			method: 'POST',
			payload: {email}
		});

		return is_internal_candidate;
	};

	const enableConvertInternalCandidateToAdmin = async ({cancelled, email}: {cancelled: boolean; email: string}) => {
		const isInternalCandidate = await checkIfCurrentAdminEmailForInternalCandidate({email});
		if (cancelled) return;
		setIsInternalCandidate(!!isInternalCandidate);
		if (isInternalCandidate) {
			methods.setValue('convert_internal_candidate', ['convert_internal_candidate'], {
				shouldValidate: false
			});
		}
	};

	const checkInternalCandidateConversion = (email: string, isCancelled: boolean) => {
		const canCheck = websiteSettings?.enable_internal_data_hub || websiteSettings?.internal_candidates_as_admin_users;

		if (!canCheck) return;

		enableConvertInternalCandidateToAdmin({
			cancelled: isCancelled,
			email
		});
	};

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
