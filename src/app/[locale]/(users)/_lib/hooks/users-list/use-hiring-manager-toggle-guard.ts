import {useEffect} from 'react';
import {UseFormReturn} from 'react-hook-form';
import {IUserModalFormValues} from '@users/_lib/models/users-list.interface';

export const useHiringManagerToggleGuard = ({
	isHiringManagerSelected,
	methods
}: {
	isHiringManagerSelected: boolean;
	methods: UseFormReturn<IUserModalFormValues>;
}): void => {
	const validateHiringManagerToggles = () => {
		const canRequest = methods.getValues('can_request_job');
		const canReceive = methods.getValues('can_receive_applicant');
		if (!canRequest && !canReceive) {
			methods.setValue('can_request_job', true, {shouldValidate: false});
		}
	};

	useEffect(() => {
		if (!isHiringManagerSelected) return;
		validateHiringManagerToggles();
	}, [isHiringManagerSelected, methods]);
};
