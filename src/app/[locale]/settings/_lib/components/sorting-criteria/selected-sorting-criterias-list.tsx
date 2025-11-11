import React from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Flex, Grid, GridCol, ScrollArea, Text} from '@mantine/core';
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
	remove,
	showTotalPercentMessage
}: ISelectedSortingCriteriasListProps): React.ReactElement => {
	const {onSubmitList, isLoading, submitLoading} = useSortingCriteriaList();
	const t = useTranslations('sorting_criteria');
	const {getFieldArray} = useSubmitCreiterisItem();
	const inputSchema = getInputSchemaListItem({t});
	const {isMediumScreen} = useScreen();

	return (
		<GridCol
			pb={0}
			span={{base: 12, lg: 8}}
			h={{base: '50vh', lg: '100vh'}}
		>
			<KbListPrimaryCard>
				{isLoading ? (
					<SkeletonList />
				) : (
					<Flex direction="column" gap="md" justify="center">
						{!isMediumScreen && (
							<Grid gutter="md">
								<GridCol span={{xxl: 9, md: 9, lg: 8}}>
									<Text fw={500}>
										{t('selected_criterias')}
									</Text>
								</GridCol>
								<GridCol span={{xxl: 3, md: 3, lg: 4}}>
									<Text fw={500}>{t('percent')}</Text>
								</GridCol>
							</Grid>
						)}
						<ScrollArea
							// h={{
							// 	sm: '50vh',
							// 	lg: '88.6vh',
							// 	md: '45.5vh',
							// 	xl: '88.6vh'
							// }}
							h={{base: '38vh', lg: '90vh'}}
							type="auto"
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
																? 12
																: {
																	base: 9,
																	md: 7.5,
																	lg: 8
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
															? 12
															: {
																xxl: 9,
																md: 9,
																lg: 8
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
															? 6
															: {
																lg: 4,
																xxl: 3,
																md: 3
															}
													}
												>
													<Flex gap="md" w={'100%'}>
														{inputSchema.map(
															(schema) => {
																return (
																	<Box
																		key={
																			schema.name
																		}
																		w={
																			'100%'
																		}
																	>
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
																	</Box>
																);
															}
														)}
														{!isMediumScreen && (
															<KbCardActionButton
																color={
																	LAYOUT_COLORS.DANGER_4
																}
																icon={IconTrash}
																onClick={() =>
																	remove(
																		index
																	)
																}
																wrapperSize="43px"
															/>
														)}
													</Flex>
												</GridCol>
												{isMediumScreen && (
													<GridCol
														span={
															isMediumScreen
																? {base: 6}
																: {base: 1}
														}
													>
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
													</GridCol>
												)}
											</Grid>
										);
									})}
									<Flex
										justify={
											isMediumScreen ? 'center' : 'end'
										}
										mt="lg"
									>
										<KbProtected
											{...SETTINGS_SORTING_CRITERIA_PERMISSIONS.canUpdateSortingCriteriaSettings()}
										>
											<Box
												w={
													isMediumScreen
														? '100%'
														: '20%'
												}
												style={{
													height: 43,
													alignSelf: isMediumScreen
														? 'center'
														: 'flex-end'
												}}
											>
												<KbButton
													schema={{
														label: t('save'),
														type: 'submit',
														disabled:
															showTotalPercentMessage ||
															submitLoading,
														loading: submitLoading
													}}
												/>
											</Box>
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
