import {useEffect} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {IUserModalFormValues} from '@settings/_lib/models/settings.users.interface';

export const useHmToggleGuard = ({
	isHiringManagerSelected,
	methods
}: {
	isHiringManagerSelected: boolean;
	methods: UseFormReturn<IUserModalFormValues>;
}): void => {
	useEffect(() => {
		if (!isHiringManagerSelected) return;
		const canRequest = methods.getValues('can_request_job');
		const canReceive = methods.getValues('can_receive_applicant');
		if (!canRequest && !canReceive) {
			methods.setValue('can_request_job', true, {shouldValidate: false});
		}
	}, [isHiringManagerSelected, methods]);
};
