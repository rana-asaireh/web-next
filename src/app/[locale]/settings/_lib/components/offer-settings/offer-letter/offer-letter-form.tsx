'use client';

import React, {useEffect} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FormProvider} from 'react-hook-form';
import {Divider, Flex, Group, ScrollArea, SimpleGrid, Text, Typography} from '@mantine/core';
import {KbButton, KbCopy, KbError, KbInputsRenderer} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLocale, useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useOfferLetterForm} from '@settings/_lib/hooks/offer-letter/use-offer-letter-form';
import {
	getBackButtonSchema,
	getOfferLetterFormSchema,
	getSubmitButtonSchema
} from '@settings/_lib/utils/offer-settings/offer-letter-form-schema';
import {IOfferLetterFormValues} from '@settings/_lib/models/offer-letter.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {PreviewContentModalWrapper} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal-wrapper';
import {useDisclosure} from '@mantine/hooks';
import {SalaryScaleLevels} from '@settings/_lib/components/offer-settings/salary-scale-levels/salary-scale-levels';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';

export const OfferLetterForm = ({id}: {id?: string}): React.ReactElement => {
	const {variables, selectedDoc, onSubmit, isSubmitLoading, submitLabel, goBack, error, title} = useOfferLetterForm({
		id
	});
	const t = useTranslations('offer_letter');
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	const mainOfferLetterInputsSchema = getOfferLetterFormSchema({t});
	const nameInputSchema = mainOfferLetterInputsSchema[0];
	const contentInputSchema = mainOfferLetterInputsSchema[1];
	const methods = useZodForm<IOfferLetterFormValues>({inputSchema: mainOfferLetterInputsSchema});
	const [isPreviewModalContentOpened, {open: openPreviewModalContent, close: closePreviewModalContent}] =
		useDisclosure(false);

	useEffect(() => {
		if (selectedDoc) {
			const defaultValues = {
				name: selectedDoc.name,
				content: selectedDoc.content,
				...Object.fromEntries(selectedDoc.salary_scale_units.map((unit) => [unit.level.name, unit._id]))
			};
			prepareFormData(defaultValues, local, '');
			methods.reset(defaultValues);
		}

		return () => {
			methods.reset({});
		};
	}, [selectedDoc, local]);

	return (
		<>
			<KbBackWithTitle title={title} withBack withLocale route={OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<SimpleGrid spacing="sm" verticalSpacing="lg">
							<KbInputsRenderer inputSchema={nameInputSchema} />
							<Flex gap={'md'} direction={'column'}>
								<Typography>{t('list_of_variables')}</Typography>
								<ScrollArea h="150px" type="auto" dir="horizontal" scrollbarSize="7px">
									<Flex direction="row" wrap="wrap" gap="sm">
										{variables?.map((name: string) => (
											<KbCopy
												key={name}
												variable={`\${${name}}`}
												align="center"
												size="md"
												radius={4}
												mih={10}
												bg="var(--mantine-border-light)"
												c="misc.4"
												style={{direction: 'ltr'}}
											/>
										))}
									</Flex>
								</ScrollArea>
							</Flex>
							<Divider />
							<SimpleGrid spacing="md" cols={{base: 1, md: 2}}>
								<SalaryScaleLevels />
							</SimpleGrid>
							<KbInputsRenderer inputSchema={contentInputSchema} />
						</SimpleGrid>
						<Group justify="flex-end" mt="md">
							<KbButton schema={getBackButtonSchema({t})} onClick={goBack} />
							<PreviewContentModalWrapper
								disabled={!methods.formState.isValid}
								closePreviewModalContent={closePreviewModalContent}
								openPreviewModalContent={openPreviewModalContent}
								isPreviewModalContentOpened={isPreviewModalContentOpened}
							/>
							<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateOffersLetterSettings()}>
								<KbButton
									schema={getSubmitButtonSchema({
										disabled: !methods.formState.isDirty,
										submitLabel,
										isSubmitLoading
									})}
								/>
							</KbProtected>
						</Group>
						{error?.message && (
							<KbError>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
							</KbError>
						)}
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</>
	);
};
