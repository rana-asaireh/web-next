import React from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, Grid, GridCol, Text} from '@mantine/core';
import {ISortingCriteriaListProps} from '@settings/_lib/models/sorting-criteria.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbButton, KbCardActionButton} from '@bloovo/web-core/ui';
import {IconTrash} from '@tabler/icons-react';
import {FormProvider} from 'react-hook-form';
import {KbNumber} from '@bloovo/web-core/inputs';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {useSortingCriteriaList} from '@settings/_lib/hooks/use-sorting-criteria-list';
import {SkeletonList} from '@settings/_lib/components/sorting-criteria/skeleton-list';

export const SelectedCriteriasList = ({
	criteriaItem
}: ISortingCriteriaListProps): React.ReactElement => {
	const locale = useLocale();
	const {
		criteriaItems,
		deleteItem,
		onSubmitList,
		methods,
		inputListSchema,
		isLoading
	} = useSortingCriteriaList({criteriaItem});

	const t = useTranslations('sorting_criteria');

	// const values= methods.watch()

	return (
		<GridCol span={8} h={'100vh'}>
			<KbListPrimaryCard>
				{isLoading ? (
					<SkeletonList />
				) : (
					<Flex direction={'column'} gap={'md'} justify={'center'}>
						<Grid gutter={'md'}>
							<GridCol span={9}>
								<Text fw={'bold'}>
									{t('selected_criterias')}
								</Text>
							</GridCol>
							<GridCol span={2}>
								<Text fw={'bold'}>{t('percent')}</Text>
							</GridCol>
						</Grid>
						<FormProvider {...methods}>
							<form onSubmit={methods.handleSubmit(onSubmitList)}>
								{criteriaItems?.map((item, index) => (
									<Grid key={index} gutter={'md'}>
										<GridCol span={9}>
											<Flex
												align={'center'}
												p={'sm'}
												bg={'primary.3'}
												bdrs={'sm'}
											>
												<Text>
													{getFieldTranslation({
														field: item,
														locale
													})}
												</Text>
											</Flex>
										</GridCol>
										<GridCol span={2}>
											{inputListSchema?.map((schema) => (
												<GridCol
													key={item.name}
													m={0}
													p={0}
												>
													{/*<KbInputsRenderer inputSchema={{*/}
													{/*	...schema,*/}
													{/*	name: `${item.name}`,*/}
													{/*	value: item.percent,*/}
													{/*}}/>*/}
													<KbNumber
														schema={{
															...schema,
															name: `${item._id}`,
															value: item.percent
														}}
														value={item.percent}
													/>
												</GridCol>
											))}
										</GridCol>
										<GridCol span={1}>
											<KbCardActionButton
												color={LAYOUT_COLORS.DANGER_4}
												icon={IconTrash}
												onClick={() =>
													deleteItem({item})
												}
												wrapperSize="43px"
											/>
										</GridCol>
									</Grid>
								))}

								<Flex justify={'end'} mt={'lg'}>
									<KbButton
										schema={{
											label: t('save'),
											type: 'submit',
											fullWidth: false
										}}
										// onClick={listMethods.handleSubmit(onSubmitList)}
									/>
									{/*<Button type={'submit'}>save</Button>*/}
								</Flex>
							</form>
						</FormProvider>
					</Flex>
				)}
			</KbListPrimaryCard>
		</GridCol>
	);
};
