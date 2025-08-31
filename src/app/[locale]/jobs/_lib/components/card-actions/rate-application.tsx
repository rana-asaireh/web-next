'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconStar} from '@tabler/icons-react';
import useRateApplication from '@jobs/_lib/components/card-actions/hooks/use-rate-application';
import {FieldValues, FormProvider} from 'react-hook-form';
import {Box, Stack, Text} from '@mantine/core';
import {getRatingFormSchema} from '@jobs/_lib/utils/hiring-process/schemas/rating-form-schema';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	KbCardActionButton,
	KbModal,
	KbRate,
	KbInputsRenderer,
	KbBlockquoteMessage
} from '@bloovo/web-core/ui';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const RateApplication: React.FC<{applicationId?: string}> = ({
	applicationId = ''
}) => {
	const t = useTranslations('rating');
	const ratingFormSchema = getRatingFormSchema({t});
	const methods = useZodForm({
		inputSchema: [ratingFormSchema]
	});

	const {
		rate,
		loading,
		error,
		openRateApplicationModal,
		setRate,
		setRateApplicationModal,
		handleSubmitRateApplication
	} = useRateApplication({
		applicationId,
		setValue: methods.setValue,
		reset: methods.reset,
		t
	});

	const handleFormSubmit = (data: FieldValues) => {
		handleSubmitRateApplication({
			rating: rate,
			comment: data?.comment
		});
	};

	return (
		<>
			<KbProtectedButton
				requiredPermissions={[
					USER_PERMISSIONS.JOB_APPLICATION_RATE_APPLICANT
				]}
				allowedUserTypes={[]}
			>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconStar}
					onClick={() => setRateApplicationModal(true)}
					tooltipTitle={t('rate_application')}
				/>
			</KbProtectedButton>
			<FormProvider {...methods}>
				<KbModal
					modalSchema={{
						title: t('rate_application'),
						size: 'md',
						growSubmitButtons: true,
						closeIcon: true,
						submitLabel: t('rate'),
						disabled: !methods.watch('comment') || !rate
					}}
					isModalFooterDisabled={loading}
					opened={openRateApplicationModal}
					setOpened={setRateApplicationModal}
					onSubmitClick={methods.handleSubmit(handleFormSubmit)}
					allowedUserTypes={[USER_TYPE.ADMIN]}
				>
					<Stack gap="sm">
						<KbRate
							schema={{
								name: 'rating',
								label: t('add_new_rate'),
								isRequired: true,
								isRatingRowDirection: true,
								colorLabel: LAYOUT_COLORS.BLACK
							}}
							value={0}
							onChange={(event) => setRate(event?.value)}
						/>
						<KbInputsRenderer inputSchema={ratingFormSchema} />
						{error?.message && (
							<Box mt="lg">
								<KbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>
										{error?.message}
									</Text>
								</KbBlockquoteMessage>
							</Box>
						)}
					</Stack>
				</KbModal>
			</FormProvider>
		</>
	);
};

export default RateApplication;
