'use client';

import React, {useEffect} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FormProvider} from 'react-hook-form';
import {Divider, Flex, Group, ScrollArea, SimpleGrid, Text, Typography} from '@mantine/core';
import {KbButton, KbCopy, KbError, KbInputsRenderer} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useLocale, useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useOfferLetterForm} from '@settings/_lib/hooks/offer-settings/offer-letter/use-offer-letter-form';
import {
	getBackButtonSchema,
	getOfferLetterFormSchema,
	getSubmitButtonSchema
} from '@settings/_lib/utils/offer-settings/offer-letter-form-schema';
import {IOfferLetterFormValues} from '@settings/_lib/models/offer-letter.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {PreviewContentModalWrapper} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal-wrapper';
import {useDisclosure} from '@mantine/hooks';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import DependentDropdownsLevels from '@settings/_lib/components/dynamic-levels-form/dependent-dropdowns-levels/dependent-dropdowns-levels';
import {getLevelsFormSchema} from '@settings/_lib/utils/dynamic-levels-form/dependent-dropdowns-levels-schema';

export const OfferLetterForm = ({id}: {id?: string}): React.ReactElement => {
	const {
		variables,
		selectedDoc,
		onSubmit,
		isSubmitLoading,
		submitLabel,
		goBack,
		error,
		title,
		createUpdatePermissions,
		salaryScaleData
	} = useOfferLetterForm({id});

	const t = useTranslations('offer_letter');
	const locale = useLocale();
	const mainSchema = getOfferLetterFormSchema({t});
	const levelSchemas = getLevelsFormSchema({t, dependentDropdownsData: salaryScaleData, previousValues: [], locale});
	const inputSchema = [...mainSchema, ...levelSchemas];

	const methods = useZodForm<IOfferLetterFormValues>({
		inputSchema,
		validateDependencyFields: true
	});

	const [isPreviewModalContentOpened, {open: openPreviewModalContent, close: closePreviewModalContent}] =
		useDisclosure(false);

	useEffect(() => {
		if (selectedDoc && id && salaryScaleData) {
			// Build salary_scale_units object: {L1: "id1", L2: "id2", L3: "id3"}
			const salaryScaleUnitsObj: Record<string, string> = {};
			selectedDoc.salary_scale_units?.forEach((unit) => {
				if (unit.level?.name) {
					salaryScaleUnitsObj[unit.level.name] = unit._id;
				}
			});
			methods.reset({
				name: selectedDoc.name,
				content: selectedDoc.content,
				...salaryScaleUnitsObj
			});
		}

		return () => methods.reset({});
	}, [selectedDoc, id, salaryScaleData]);

	return (
		<>
			<KbBackWithTitle title={title} withBack withLocale route={OFFER_SETTINGS_ROUTES.OFFER_LETTERS_LIST} />
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<SimpleGrid spacing="sm" verticalSpacing="lg">
							<KbInputsRenderer inputSchema={mainSchema[0]} />
							<Flex gap="md" direction="column">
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
							{salaryScaleData && salaryScaleData?.length > 0 && (
								<SimpleGrid spacing="md" cols={{base: 1, md: 2}}>
									<DependentDropdownsLevels dependentDropdownsData={salaryScaleData || []} />
								</SimpleGrid>
							)}
							<KbInputsRenderer inputSchema={mainSchema[1]} />
						</SimpleGrid>
						<Group justify="flex-end" mt="md">
							<KbButton schema={getBackButtonSchema({t})} onClick={goBack} />
							<PreviewContentModalWrapper
								disabled={!methods.formState.isValid}
								closePreviewModalContent={closePreviewModalContent}
								openPreviewModalContent={openPreviewModalContent}
								isPreviewModalContentOpened={isPreviewModalContentOpened}
							/>
							<KbProtected {...createUpdatePermissions}>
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
