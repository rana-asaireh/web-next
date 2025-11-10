import {useEffect, useMemo} from 'react';
import {UseFormReturn, useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getDelegationFormSchema} from '@settings/_lib/utils/users/users-list/user-modal.schema';
import {IUserModalFormValues} from '@settings/_lib/models/settings.users.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

export const useUserModalForm = ({
	t,
	baseSchema,
	hiringManagerSchema,
	convertToAdminSchema,
	delegationToggleSchema
}: {
	t: ITranslateFunction;
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	convertToAdminSchema: InputSchema;
	delegationToggleSchema: InputSchema;
}): {
	methods: UseFormReturn<IUserModalFormValues>;
	delegationFormSchema: InputSchema[];
} => {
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
			methods.unregister('delegation_to');
		}
	}, [isDelegationNotSpecified, methods]);

	return {
		methods,
		delegationFormSchema
	};
};
