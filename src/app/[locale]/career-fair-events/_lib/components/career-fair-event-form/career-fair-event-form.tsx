'use client';

import {Box, Flex, Grid} from '@mantine/core';
import React from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {CAREER_FAIR_EVENTS_ROUTES} from '@career/_lib/constants/routes.constants';
import {useCareerFairEventForm} from '@career/_lib/hooks/career-fair-event-form/use-career-fair-event-form';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const CareerFairEventForm: React.FC<{careerFairEventData?: ICareerFairEvent}> = ({careerFairEventData}) => {
	const isEditMode = !!careerFairEventData?._id;
	const t = useTranslations('career_fair_events');
	const {isLoading, methods, handleSubmit, careerFairEventFormFirstColSchema, careerFairEventFormSecondColSchema} =
		useCareerFairEventForm({
			careerFairEventData
		});

	const onSubmit = async (data: ICareerFairEvent) => {
		await handleSubmit({formValues: {...data}});
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<KbBackWithTitle
					withBack
					withLocale
					title={t(isEditMode ? 'update_event' : 'create_new_event')}
					route={CAREER_FAIR_EVENTS_ROUTES.LIST}
				/>

				<KbListPrimaryCard>
					<Grid>
						<Grid.Col span={{base: 12, lg: 6, xxl: 4}}>
							<Flex gap="md" direction="column">
								{careerFairEventFormFirstColSchema.map((schema) => (
									<Box key={schema.name}>
										<KbInputsRenderer inputSchema={schema} />
									</Box>
								))}
							</Flex>
						</Grid.Col>
						<Grid.Col span={{base: 12, lg: 6, xxl: 4}}>
							<Flex gap="md" direction="column">
								{careerFairEventFormSecondColSchema.map((schema) => (
									<Box key={schema.name} h={schema.name === 'image' ? '250px' : 'auto'}>
										<KbInputsRenderer inputSchema={schema} />
									</Box>
								))}
							</Flex>
						</Grid.Col>
					</Grid>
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
									loading: isLoading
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
