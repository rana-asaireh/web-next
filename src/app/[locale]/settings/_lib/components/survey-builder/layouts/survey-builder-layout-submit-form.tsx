'use client';

import React, {useEffect} from 'react';
import {Flex, Group, ScrollArea, SimpleGrid, Text, Typography} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbButton, KbCopy, KbInputsRenderer} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useScreen} from '@bloovo/web-core/hooks';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS} from '@settings/_lib/permissions/settings.survey-builder-layout.permissions';
import {useSurveyBuilderLayoutForm} from '@settings/_lib/hooks/survey-builder/layout/use-survey-builder-layout-form';
import {
	ISurveyBuilderLayoutFormValues,
	ISurveyBuilderLayoutSubmitFormProps
} from '@/app/[locale]/settings/_lib/models/survey-builder-layout.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SurveyBuilderLayoutPreviewModal} from '@settings/_lib/components/survey-builder/layouts/survey-builder-layout-preview-modal';

export const SurveyBuilderLayoutSubmitForm = ({id}: ISurveyBuilderLayoutSubmitFormProps): React.ReactElement => {
	const t = useTranslations('survey_builder');
	const {onSubmit, inputSchema, variables, isSubmitLoading, selectedLayout, title, submitLabel} =
		useSurveyBuilderLayoutForm({id});
	const {isMediumScreen} = useScreen();
	const [isPreviewOpen, {open: openPreview, close: closePreview}] = useDisclosure(false);
	const methods = useZodForm<ISurveyBuilderLayoutFormValues>({
		inputSchema
	});

	useEffect(() => {
		const {name, content, active} = selectedLayout || {};
		if (name && content) {
			methods.reset({
				name,
				content,
				active
			});
		}
	}, [selectedLayout]);

	return (
		<Flex direction="column">
			<KbBackWithTitle title={title} withBack withLocale />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit)}>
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
								? SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS.canUpdateSurveyBuilderLayout()
								: SETTINGS_SURVEY_BUILDER_LAYOUT_PERMISSIONS.canCreateSurveyBuilderLayout())}
						>
							<Group justify="flex-end" mt="md">
								<KbButton
									schema={{
										label: t('preview'),
										fullWidth: isMediumScreen,
										variant: 'light'
									}}
									onClick={openPreview}
								/>
								<KbButton
									schema={{
										type: 'submit',
										label: submitLabel,
										variant: 'filled',
										fullWidth: isMediumScreen,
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
				content={methods.getValues('content') || ''}
			/>
		</Flex>
	);
};
