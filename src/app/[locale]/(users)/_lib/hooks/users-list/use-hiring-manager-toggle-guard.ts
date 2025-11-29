import {useEffect} from 'react';
import {useWatch} from 'react-hook-form';
import {UseFormReturn} from 'react-hook-form';
import {IUserModalFormValues} from '@users/_lib/models/admin-users-list.interface';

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
	// Watch selected roles to detect hiring manager selection
	const selectedRoles = useWatch({control: methods.control, name: 'roles'});

	// Watch permission toggles to enforce hiring manager rules
	const [canRequest, canReceive] = useWatch({
		control: methods.control,
		name: ['can_request_job', 'can_receive_applicant']
	});

	// Determine if hiring manager role is currently selected
	const isHiringManager = isHiringManagerSelected(selectedRoles);

	/**
	 * Ensures at least one permission is enabled when hiring manager is selected.
	 * Auto-enables can_request_job if both permissions are disabled.
	 */
	const enforceHiringManagerPermissions = () => {
		if (!isHiringManager) return;

		// Auto-enable can_request_job when both permissions are off
		if (!canRequest && !canReceive) {
			methods.setValue('can_request_job', true, {shouldValidate: false});
		}
	};

	// Re-enforce permissions whenever hiring manager status or permissions change
	useEffect(() => {
		enforceHiringManagerPermissions();
	}, [isHiringManager, canRequest, canReceive, methods]);
};
