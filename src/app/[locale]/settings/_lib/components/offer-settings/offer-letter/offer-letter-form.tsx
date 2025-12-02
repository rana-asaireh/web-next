'use client';

import React, {useEffect} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {FormProvider} from 'react-hook-form';
import {Divider, Flex, Group, ScrollArea, SimpleGrid, Text, Typography} from '@mantine/core';
import {IKbOption, InputSchema, KbButton, KbCopy, KbError, KbInputsRenderer} from '@bloovo/web-core/ui';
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
	getLevelsFormSchema,
	getOfferLetterFormSchema,
	getSubmitButtonSchema
} from '@settings/_lib/utils/offer-settings/offer-letter-form-schema';
import {IOfferLetterFormValues} from '@settings/_lib/models/offer-letter.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {transformOfferItemData} from '@settings/_lib/utils/offer-settings/offer-letter';
import {PreviewContentModalWrapper} from '@settings/_lib/components/offer-settings/preview-modal/preview-content-modal-wrapper';
import {useDisclosure} from '@mantine/hooks';

export const OfferLetterForm = ({id}: {id?: string}): React.ReactElement => {
	const {variables, selectedDoc, onSubmit, isSubmitLoading, submitLabel, goBack, salaryScaleData, error} =
		useOfferLetterForm({id});
	const t = useTranslations('offer_letter');
	const local = useLocale() as LANGUAGES_ABBREVIATION;
	const inputSchema = getOfferLetterFormSchema({t});
	const inputLevelsSchema = getLevelsFormSchema({t});
	const methods = useZodForm<IOfferLetterFormValues>({inputSchema});
	const {name, content} = methods.watch();
	const [isPreviewModalContentOpened, {open: openPreviewModalContent, close: closePreviewModalContent}] =
		useDisclosure(false);
	useEffect(() => {
		if (selectedDoc) {
			const data = transformOfferItemData(selectedDoc);
			prepareFormData(data, local, '');
			methods.reset(data);
			methods.clearErrors();
		}
	}, [selectedDoc, local, methods]);

	return (
		<>
			<KbListPrimaryCard>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
						<SimpleGrid spacing="sm" verticalSpacing="lg">
							<KbInputsRenderer inputSchema={inputSchema[0]} />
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
											/>
										))}
									</Flex>
								</ScrollArea>
							</Flex>
							<Divider />
							<SimpleGrid spacing="md" cols={{base: 1, md: 2}}>
								{salaryScaleData?.map((scale, index) => (
									<KbInputsRenderer
										key={`${scale._id}-${scale.name}`}
										inputSchema={
											{
												...inputLevelsSchema,
												options: (): IKbOption[] => {
													return scale.units?.map(({name, _id}) => ({
														label: name,
														value: _id,
														id: _id
													}));
												},
												name: scale.name,
												label: scale.name,
												disabled:
													index == 0
														? false
														: methods.watch(`${salaryScaleData[index - 1]?.name}`) ===
																undefined ||
															methods.watch(`${salaryScaleData[index - 1]?.name}`) === ''
											} as InputSchema
										}
									/>
								))}
							</SimpleGrid>
							<KbInputsRenderer inputSchema={inputSchema[1]} />
						</SimpleGrid>
						<Group justify="flex-end" mt="md">
							<KbButton schema={getBackButtonSchema({t})} onClick={goBack} />
							<PreviewContentModalWrapper
								previewContent={content}
								previewDocName={name}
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
