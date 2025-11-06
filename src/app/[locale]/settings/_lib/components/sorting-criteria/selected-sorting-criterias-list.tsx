import React from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, Grid, GridCol, ScrollArea, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	KbButton,
	KbCardActionButton,
	KbInputsRenderer
} from '@bloovo/web-core/ui';
import {IconTrash} from '@tabler/icons-react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useSortingCriteriaList} from '@settings/_lib/hooks/sorting-criteria/use-sorting-criteria-list';
import {SkeletonList} from '@settings/_lib/components/sorting-criteria/skeleton-list';
import {useSubmitCreiterisItem} from '@settings/_lib/hooks/sorting-criteria/use-submit-creiteris-item';
import {getInputSchemaListItem} from '@settings/_lib/utils/sorting-criteria/sorting-criteria-form-schema';
import {ISelectedSortingCriteriasListProps} from '@settings/_lib/models/sorting-criteria.interface';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_SORTING_CRITERIA_PERMISSIONS} from '@settings/_lib/permissions/settings.sorting-criteria.permissions';
import {useScreen} from '@bloovo/web-core/hooks';

export const SelectedSortingCriteriasList = ({
	fields,
	methodsListForm,
	remove
}: ISelectedSortingCriteriasListProps): React.ReactElement => {
	const {onSubmitList, isLoading} = useSortingCriteriaList();
	// const message=(error as Error &{errors:IErrorMessage[]})?.errors?.[0]?.error?.message
	// const message=error?.error?.message
	const t = useTranslations('sorting_criteria');
	const {getFieldArray} = useSubmitCreiterisItem();
	const inputSchema = getInputSchemaListItem({t});
	const {isMediumScreen} = useScreen();

	return (
		<GridCol span={{base: 12, lg: 8}} h={{base: '100%', lg: '100vh'}}>
			<KbListPrimaryCard>
				{isLoading ? (
					<SkeletonList />
				) : (
					<Flex direction="column" gap="md" justify="center">
						{!isMediumScreen && (
							<Grid gutter="md">
								<GridCol span={{base: 9, md: 7.5, lg: 8.5}}>
									<Text fw={500}>
										{t('selected_criterias')}
									</Text>
								</GridCol>
								<GridCol span={{base: 2, md: 4.5, lg: 2}}>
									<Text fw={500}>{t('percent')}</Text>
								</GridCol>
							</Grid>
						)}
						<ScrollArea
							type="auto"
							h={{base: '50vh', lg: '100vh'}}
							scrollbars="y"
						>
							<FormProvider {...methodsListForm}>
								<form
									onSubmit={methodsListForm.handleSubmit(
										onSubmitList
									)}
								>
									{fields?.map((item, index) => {
										return (
											<Grid
												key={item.id}
												gutter="md"
												mt={index == 0 ? '' : 'sm'}
											>
												{isMediumScreen && (
													<GridCol
														span={
															isMediumScreen
																? {base: 12}
																: {
																	base: 9,
																	md: 7.5,
																	lg: 8.5
																}
														}
													>
														<Text fw={500}>
															{t(
																'selected_criterias'
															)}
														</Text>
													</GridCol>
												)}
												<GridCol
													span={
														isMediumScreen
															? {base: 12}
															: {
																base: 9,
																md: 7.5,
																lg: 8.5
															}
													}
												>
													<Flex
														align="center"
														px="md"
														bg="primary.3"
														bdrs="sm"
														mih={43}
													>
														<Text>
															{t(item?.name) ||
																''}
														</Text>
													</Flex>
												</GridCol>
												<GridCol
													span={
														isMediumScreen
															? {base: 6}
															: {
																base: 2,
																md: 3,
																lg: 2.5
															}
													}
													mih={43}
												>
													{inputSchema.map(
														(schema) => {
															return (
																<KbInputsRenderer
																	key={
																		schema.name
																	}
																	inputSchema={{
																		...getFieldArray(
																			{
																				schema,
																				index,
																				key: `${schema.name}`,
																				t
																			}
																		),
																		label: isMediumScreen
																			? t(
																				'percent'
																			)
																			: undefined
																	}}
																	onInputChange={() => {
																		const keyValue =
																			methodsListForm.getValues(
																				'criteria'
																			) ||
																			'';
																		methodsListForm.setValue(
																			'criteria',
																			keyValue
																		);
																	}}
																></KbInputsRenderer>
															);
														}
													)}
												</GridCol>
												<GridCol
													span={
														isMediumScreen
															? {base: 6}
															: {base: 1}
													}
												>
													{isMediumScreen ? (
														<Flex
															align="end"
															justify="center"
															h="100%"
														>
															<KbButton
																schema={{
																	type: 'button',
																	label: t(
																		'delete'
																	),
																	color: LAYOUT_COLORS.DANGER_4,
																	leftSection:
																		(
																			<IconTrash
																				size={
																					16
																				}
																			/>
																		),
																	height: '43px',
																	variant:
																		'outline'
																}}
																onClick={() =>
																	remove(
																		index
																	)
																}
															/>
														</Flex>
													) : (
														<KbCardActionButton
															color={
																LAYOUT_COLORS.DANGER_4
															}
															icon={IconTrash}
															onClick={() =>
																remove(index)
															}
															wrapperSize="43px"
														/>
													)}
												</GridCol>
											</Grid>
										);
									})}
									{/*
									map ,
									check !errors[0].property

									*/}
									{/*<KbErrorMessage*/}
									{/*error={error}*/}

									{/*/>*/}

									{/*{message  && (*/}
									{/*	<Box mt="lg">*/}
									{/*		<KbBlockquoteMessage>*/}
									{/*			<Text c="danger.5">{message}</Text>*/}
									{/*		</KbBlockquoteMessage>*/}
									{/*	</Box>*/}
									{/*)}*/}
									<Flex justify="end" mt="lg">
										<KbProtected
											{...SETTINGS_SORTING_CRITERIA_PERMISSIONS.canUpdateSortingCriteriaSettings()}
										>
											<KbButton
												schema={{
													label: t('save'),
													type: 'submit',
													fullWidth: !!isMediumScreen
												}}
											/>
										</KbProtected>
									</Flex>
								</form>
							</FormProvider>
						</ScrollArea>
					</Flex>
				)}
			</KbListPrimaryCard>
		</GridCol>
	);
};
