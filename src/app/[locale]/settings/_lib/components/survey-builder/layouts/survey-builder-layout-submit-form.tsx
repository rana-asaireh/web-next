'use client';

import React, {useEffect} from 'react';
import {Flex, Group, ScrollArea, SimpleGrid, Text, Typography} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {FormProvider} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbButton, KbCopy, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useScreen} from '@bloovo/web-core/hooks';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_SURVEY_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder.permissions';
import {useSurveyBuilderLayoutForm} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layout-form';
import {
	ISurveyBuilderLayoutForm,
	ISurveyBuilderLayoutSubmitFormProps
} from '@settings/_lib/models/survey-builder-layout.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SurveyBuilderLayoutPreviewModal} from '@settings/_lib/components/survey-builder/layouts/survey-builder-layout-preview-modal';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {SETTINGS_SURVEY_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbSubmitFormButton} from '@core-adapter/_lib/components/kb-submit-form-button/kb-submit-form-button';

export const SurveyBuilderLayoutSubmitForm = ({id}: ISurveyBuilderLayoutSubmitFormProps): React.ReactElement => {
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
	const t = useTranslations('survey_builder');
	const {onSubmit, inputSchema, variables, isSubmitLoading, selectedLayout, title, submitLabel} =
		useSurveyBuilderLayoutForm({id});
	const {isMediumScreen} = useScreen();
	const [isPreviewOpen, {open: openPreview, close: closePreview}] = useDisclosure(false);
	const methods = useZodForm<ISurveyBuilderLayoutForm>({
		inputSchema
	});

	const backRoute = SETTINGS_SURVEY_BUILDER_ROUTES.LAYOUT_LIST;

	useEffect(() => {
		const formData = {...selectedLayout};
		prepareFormData(formData, locale, '');
		methods.reset(formData);
	}, [selectedLayout]);

	return (
		<Flex direction="column">
			<KbBackWithTitle title={title} withBack withLocale route={backRoute} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<SimpleGrid spacing="sm">
							<KbInputsRenderer inputSchema={inputSchema[0]} />
							<KbInputsRenderer inputSchema={inputSchema[1]} />
							<Typography>{t('layout_list_of_variables')}</Typography>
							<ScrollArea mah="200px" type="auto" dir="horizontal" scrollbarSize="7px">
								<Flex direction="row" wrap="wrap" gap="sm">
									{variables?.map((variable: string) => (
										<KbCopy
											key={variable}
											variable={variable}
											align="center"
											size="md"
											radius={4}
											mih={10}
											bg={'var(--mantine-border-light)'}
											c="misc.4"
										/>
									))}
								</Flex>
							</ScrollArea>
							<Text fw={500} size="18px" my="lg">
								{t('layout_survey_layout_theme')}
							</Text>
							<KbInputsRenderer inputSchema={inputSchema[2]} />
						</SimpleGrid>
						<KbProtected
							{...(id
								? SETTINGS_SURVEY_BUILDER_PERMISSIONS.canUpdateSurveyBuilderLayout()
								: SETTINGS_SURVEY_BUILDER_PERMISSIONS.canCreateSurveyBuilderLayout())}
						>
							<Group justify="flex-end" mt="md">
								<KbButton
									schema={{
										label: t('survey_layout_preview_button'),
										fullWidth: isMediumScreen,
										variant: 'light'
									}}
									onClick={openPreview}
								/>
								<KbSubmitFormButton
									buttonSchema={{
										type: 'submit',
										label: submitLabel,
										variant: 'filled',
										loading: isSubmitLoading,
										disabled: !methods.formState.isValid || !methods.formState.isDirty
									}}
								/>
							</Group>
						</KbProtected>
					</form>
				</FormProvider>
			</KbListPrimaryCard>

			<SurveyBuilderLayoutPreviewModal
				opened={isPreviewOpen}
				onClose={closePreview}
				content={methods.getValues('content')}
			/>
		</Flex>
	);
};
