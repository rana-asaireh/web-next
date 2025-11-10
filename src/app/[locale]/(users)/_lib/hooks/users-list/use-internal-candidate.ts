import {useEffect, useState} from 'react';
import {useDebouncedValue} from '@mantine/hooks';
import {useWatch} from 'react-hook-form';
import {kbFetch} from '@bloovo/web-core/utils';
import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {UseFormReturn} from 'react-hook-form';
import {IUserModalFormValues} from '@settings/_lib/models/settings.users.interface';

export const useInternalCandidate = ({
	methods,
	websiteSettings
}: {
	methods: UseFormReturn<IUserModalFormValues>;
	websiteSettings?: {
		enable_internal_data_hub?: boolean;
		internal_candidates_as_admin_users?: boolean;
	};
}): {
	isInternalCandidate: boolean;
} => {
	const [isInternalCandidate, setIsInternalCandidate] = useState(false);

	const emailValue = useWatch({control: methods.control, name: 'email'});
	const [debouncedEmail] = useDebouncedValue(emailValue, 400);

	useEffect(() => {
		if (!debouncedEmail) return;
		const canCheck =
			websiteSettings?.enable_internal_data_hub ||
			websiteSettings?.internal_candidates_as_admin_users;
		if (!canCheck) return;

		let cancelled = false;
		const checkInternalCandidate = async () => {
			try {
				const {is_internal_candidate} = await kbFetch<{
					is_internal_candidate: boolean;
				}>(USERS_SETTINGS_LINKS.IS_INTERNAL_CANDIDATE, {
					method: 'POST',
					payload: {email: debouncedEmail}
				});
				if (cancelled) return;
				setIsInternalCandidate(!!is_internal_candidate);
				if (is_internal_candidate) {
					methods.setValue('convert_internal_candidate', true, {
						shouldValidate: false
					});
				}
			} catch {
				// ignore
			}
		};
		void checkInternalCandidate();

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
