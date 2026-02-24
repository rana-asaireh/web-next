'use client';

import {Box, Flex, SimpleGrid, Text} from '@mantine/core';
import React from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbBlockquoteMessage, KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {useCareerFairEventForm} from '@career/_lib/hooks/career-fair-event-form/use-career-fair-event-form';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const CareerFairEventForm: React.FC<{careerFairEventData?: ICareerFairEvent}> = ({careerFairEventData}) => {
	const isEditMode = !!careerFairEventData?._id;
	const t = useTranslations('career_fair_events');
	const {methods, handleSubmit, careerFairEventFormFirstColSchema, careerFairEventFormSecondColSchema, error} =
		useCareerFairEventForm({
			careerFairEventData
		});

	const onSubmit = async (data: ICareerFairEvent) => {
		const actionType = isEditMode ? 'update' : 'create';
		await handleSubmit({formValues: {...data}, actionType});
	};
	const pageTitle = t(isEditMode ? 'update_event' : 'create_new_event');

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<KbBackWithTitle withBack withLocale title={pageTitle} />

				<KbListPrimaryCard>
					<SimpleGrid cols={{base: 1, lg: 2, xxl: 3}}>
						<Flex gap="md" direction="column">
							{careerFairEventFormFirstColSchema.map((schema) => (
								<Box key={schema.name}>
									<KbInputsRenderer inputSchema={schema} />
								</Box>
							))}
						</Flex>
						<Flex gap="md" direction="column">
							{careerFairEventFormSecondColSchema.map((schema) => (
								<Box key={schema.name} h={schema.name === 'image' ? '250px' : 'auto'}>
									<KbInputsRenderer inputSchema={schema} />
								</Box>
							))}
						</Flex>
						{error?.message && (
							<Box mt="lg">
								<KbBlockquoteMessage>
									<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
								</KbBlockquoteMessage>
							</Box>
						)}
					</SimpleGrid>
				</KbListPrimaryCard>
				<KbProtected
					{...(isEditMode
						? CAREER_FAIR_EVENTS_PERMISSIONS.canUpdateCareerFairEvents()
						: CAREER_FAIR_EVENTS_PERMISSIONS.canCreateCareerFairEvents())}
				>
					<Flex justify="flex-end" mt="md">
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									label: isEditMode ? t('update') : t('create'),
									type: 'submit',
									loading: methods.formState.isLoading
								}}
							/>
						</KbFormButtonWrapper>
					</Flex>
				</KbProtected>
			</form>
		</FormProvider>
	);
};

export default CareerFairEventForm;
