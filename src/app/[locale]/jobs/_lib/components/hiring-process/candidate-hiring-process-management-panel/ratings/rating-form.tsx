import {Divider, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import useCreateRating from './hooks/use-create-rating';
import {useState} from 'react';
import {getRatingFormSchema} from '@jobs/_lib/utils/hiring-process/schemas/rating-form-schema';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {
	IKbButton,
	KbButton,
	KbInputsRenderer,
	KbRate
} from '@bloovo/web-core/ui';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const RatingForm = (): React.ReactNode => {
	const t = useTranslations('rating');
	const [rate, setRate] = useState(0);
	const {createRating, isLoading} = useCreateRating();
	const ratingFormSchema = getRatingFormSchema({t});
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const methods = useZodForm<{comment: string}>({
		inputSchema: [ratingFormSchema]
	});

	const rateButtonSchema: IKbButton = {
		type: 'submit',
		label: t('rate'),
		fullWidth: false,
		loading: isLoading,
		disabled: !methods.watch('comment') || !rate
	};

	const submitRating = (data: {comment: string}) => {
		const trimmedComment = data?.comment?.trim();

		if (!trimmedComment) {
			methods.setValue('comment', '');

			return;
		}
		createRating({rating: rate, comment: trimmedComment});
		methods.setValue('comment', '');
		setRate(0);
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(submitRating)}>
				<Stack px="md" gap="sm">
					<KbRate
						schema={{
							name: 'rating',
							label: t('add_new_rate'),
							isRequired: true
						}}
						value={rate}
						onChange={(event) => setRate(event?.value)}
					/>
					<KbInputsRenderer inputSchema={ratingFormSchema} />
				</Stack>
				{hasPermission({
					requiredPermissions: [USER_PERMISSIONS.ADD_RATING]
				}) ||
					(isAllowedUserTypeToPerformAction({
						userTypes: [USER_TYPE.EMPLOYER]
					}) && (
						<>
							<Divider my="md" />
							<Flex justify="flex-end" px="md">
								<KbButton schema={rateButtonSchema} />
							</Flex>
						</>
					))}
			</form>
		</FormProvider>
	);
};

export default RatingForm;
