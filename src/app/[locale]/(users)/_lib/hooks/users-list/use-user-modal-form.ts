import {useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getDelegationFormSchema} from '@users/_lib/utils/users-list/user-modal.schema';
import {
	IUserModalFormValues,
	IUseUserModalFormParams,
	IUseUserModalFormReturn
} from '@users/_lib/models/users-list.interface';

export const useUserModalForm = ({
	t,
	baseSchema,
	hiringManagerSchema,
	convertToAdminSchema,
	delegationToggleSchema
}: IUseUserModalFormParams): IUseUserModalFormReturn => {
	const methods = useZodForm<IUserModalFormValues>({
		inputSchema: [
			...baseSchema,
			convertToAdminSchema,
			...hiringManagerSchema,
			delegationToggleSchema,
			...getDelegationFormSchema({t, isNotSpecified: false})
		],
		shouldUnregister: true
	});

	const isDelegationNotSpecified = !!useWatch({
		control: methods.control,
		name: 'delegation_not_specified'
	});

	const delegationFormSchema = useMemo(
		() =>
			getDelegationFormSchema({
				t,
				isNotSpecified: isDelegationNotSpecified
			}),
		[t, isDelegationNotSpecified]
	);

	useEffect(() => {
		if (isDelegationNotSpecified) {
			methods.clearErrors('delegation_to');
			// methods.setValue('delegation_to', undefined, {
			// 	shouldValidate: false,
			// 	shouldDirty: false
			// });
			methods.unregister('delegation_to', {keepValue: false});
		}
	}, [isDelegationNotSpecified, methods]);

	return {
		methods,
		delegationFormSchema
	};
};
