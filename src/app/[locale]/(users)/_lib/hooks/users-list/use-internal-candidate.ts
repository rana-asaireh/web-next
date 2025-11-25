import {useEffect, useState} from 'react';
import {useDebouncedValue} from '@mantine/hooks';
import {useWatch} from 'react-hook-form';
import {kbFetch} from '@bloovo/web-core/utils';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseInternalCandidateParams} from '@users/_lib/models/users-list.interface';

export const useInternalCandidate = ({
	methods,
	websiteSettings
}: IUseInternalCandidateParams): {
	isInternalCandidate: boolean;
} => {
	const [isInternalCandidate, setIsInternalCandidate] = useState(false);

	const emailValue = useWatch({control: methods.control, name: 'email'});
	const [debouncedEmail] = useDebouncedValue(emailValue, 400);

	const checkInternalCandidate = async ({
		cancelled,
		email
	}: {
		cancelled: boolean;
		email: string;
	}) => {
		const {is_internal_candidate} = await kbFetch<{
			is_internal_candidate: boolean;
		}>(ADMIN_USERS_APIS.IS_INTERNAL_CANDIDATE, {
			method: 'POST',
			payload: {email}
		});
		if (cancelled) return;
		setIsInternalCandidate(!!is_internal_candidate);
		if (is_internal_candidate) {
			methods.setValue('convert_internal_candidate', true, {
				shouldValidate: false
			});
		}
	};

	useEffect(() => {
		if (!debouncedEmail) return;
		const canCheck =
			websiteSettings?.enable_internal_data_hub ||
			websiteSettings?.internal_candidates_as_admin_users;
		if (!canCheck) return;
		let cancelled = false;
		checkInternalCandidate({cancelled, email: debouncedEmail});

		return () => {
			cancelled = true;
		};
	}, [
		debouncedEmail,
		websiteSettings?.enable_internal_data_hub,
		websiteSettings?.internal_candidates_as_admin_users,
		methods
	]);

	return {isInternalCandidate};
};
