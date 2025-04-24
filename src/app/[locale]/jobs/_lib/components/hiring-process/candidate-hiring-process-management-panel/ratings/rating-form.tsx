import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {Divider, Flex, Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider, useForm} from 'react-hook-form';
import JbRate from '@/core/ui/components/jb-rate/jb-rate';
import useCreateRating from './hooks/use-create-rating';
import {useState} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {getRatingFormSchema} from '@jobs/_lib/utils/hiring-process/schemas/rating-form-schema';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const RatingForm = (): React.ReactNode => {
	const t = useTranslations('rating');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const [rate, setRate] = useState(0);
	const {createRating, isLoading} = useCreateRating();
	const ratingFormSchema = getRatingFormSchema({t});

	const methods = useForm<{comment: string}>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: [ratingFormSchema]
			})
		)
	});

	const rateButtonSchema: IJbButton = {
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
					<JbRate
						schema={{
							name: 'rating',
							label: t('add_new_rate'),
							isRequired: true
						}}
						value={rate}
						onChange={(event) => setRate(event?.value)}
					/>
					<JbInputsRenderer inputSchema={ratingFormSchema} />
				</Stack>
				{(hasPermission({
					requiredPermissions: [USER_PERMISSIONS.ADD_RATING]
				}) ||
					isAllowedUserTypeToPerformAction({
						userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
					})) && (
					<>
						<Divider my="md" />
						<Flex justify="flex-end" px="md">
							<JbButton schema={rateButtonSchema} />
						</Flex>
					</>
				)}
			</form>
		</FormProvider>
	);
};

export default RatingForm;
