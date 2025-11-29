import {useEffect} from 'react';
import {useWatch} from 'react-hook-form';
import {UseFormReturn} from 'react-hook-form';
import {IUserModalFormValues} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';

/**
 * Guards the hiring manager role selection by ensuring that when a hiring manager role
 * is selected, at least one of the job request/receive permissions is enabled.
 *
 * This hook watches the form's role selection and permission fields. If a hiring manager
 * role is selected and both `can_request_job` and `can_receive_applicant` are disabled,
 * it automatically enables `can_request_job` to maintain data consistency.
 *
 * @param options - Configuration options for the guard
 * @param options.isHiringManagerSelected - Function that determines if the hiring manager
 *   role is present in the given roles array or string
 * @param options.methods - React Hook Form methods object for the user modal form
 *
 * @example
 * ```tsx
 * const methods = useForm<IUserModalFormValues>();
 * useHiringManagerToggleGuard({
 *   isHiringManagerSelected: (roles) => roles?.includes('hiring_manager'),
 *   methods
 * });
 * ```
 */
export const useHiringManagerToggleGuard = ({
	isHiringManagerSelected,
	methods
}: {
	isHiringManagerSelected: (roles: string[] | string | undefined) => boolean;
	methods: UseFormReturn<IUserModalFormValues>;
}): void => {
	const selectedRoles = useWatch({control: methods.control, name: 'roles'});
	const canRequest = useWatch({
		control: methods.control,
		name: 'can_request_job'
	});
	const canReceive = useWatch({
		control: methods.control,
		name: 'can_receive_applicant'
	});
	const isHiringManager = isHiringManagerSelected(selectedRoles);

	const enforceHiringManagerPermissions = () => {
		if (!isHiringManager) return;

		if (!canRequest && !canReceive) {
			methods.setValue('can_request_job', true, {shouldValidate: false});
		}
	};

	useEffect(() => {
		enforceHiringManagerPermissions();
	}, [isHiringManager, canRequest, canReceive, methods]);
};
