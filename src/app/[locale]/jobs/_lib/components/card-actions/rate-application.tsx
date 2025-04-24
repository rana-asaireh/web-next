'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {IconStar} from '@tabler/icons-react';
import JbCardActionButton from '@core/ui/components/jb-card-action-button/jb-card-action-button';
import JbModal from '@core/ui/components/jb-modal/jb-modal';
import useRateApplication from '@jobs/_lib/components/card-actions/hooks/use-rate-application';
import {FieldValues, FormProvider, useForm} from 'react-hook-form';
import {Box, Stack, Text} from '@mantine/core';
import JbRate from '@core/ui/components/jb-rate/jb-rate';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@core/utils/validations/schema-validations/form-schema.validation';
import {getRatingFormSchema} from '@jobs/_lib/utils/hiring-process/schemas/rating-form-schema';
import JbBlockquoteMessage from '@core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const RateApplication: React.FC<{applicationId?: string}> = ({
	applicationId = ''
}) => {
	const t = useTranslations('rating');
	const ratingFormSchema = getRatingFormSchema({t});
	const methods = useForm({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: [ratingFormSchema]
			})
		)
	});

	const {
		rate,
		setRate,
		loading,
		error,
		openRateApplicationModal,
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
			<JbCardActionButton
				color={LAYOUT_COLORS.HEADING}
				icon={IconStar}
				permissions={[USER_PERMISSIONS.ADD_RATING]}
				allowedUserTypes={[USER_TYPE.EMPLOYER]}
				onClick={() => setRateApplicationModal(true)}
				tooltipTitle={t('rate_application')}
			/>
			<FormProvider {...methods}>
				<JbModal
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
				>
					<Stack gap="sm">
						<JbRate
							schema={{
								name: 'rating',
								label: t('add_new_rate'),
								isRequired: true,
								isRatingRowDirection: true,
								colorLabel: LAYOUT_COLORS.BLACK
							}}
							value={rate}
							onChange={(event) => setRate(event?.value)}
						/>
						<JbInputsRenderer inputSchema={ratingFormSchema} />
						{error?.message && (
							<Box mt="lg">
								<JbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>
										{error?.message}
									</Text>
								</JbBlockquoteMessage>
							</Box>
						)}
					</Stack>
				</JbModal>
			</FormProvider>
		</>
	);
};

export default RateApplication;
