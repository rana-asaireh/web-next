import React from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, Grid, GridCol, Text} from '@mantine/core';
import {ISortingCriteriaListReturns} from '@settings/_lib/models/sorting-criteria.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbButton, KbCardActionButton} from '@bloovo/web-core/ui';
import {IconTrash} from '@tabler/icons-react';
import {FormProvider} from 'react-hook-form';
import {KbNumber} from '@bloovo/web-core/inputs';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';

export const SelectedCriteriasList = ({
	criteriaItems,
	onSubmitList,
	listMethods,
	inputListSchema,
	deleteItem
}: ISortingCriteriaListReturns): React.ReactElement => {
	const locale = useLocale();

	return (
		<GridCol span={8} h={'100vh'}>
			<KbListPrimaryCard>
				<Flex direction={'column'} gap={'md'} justify={'center'}>
					<Grid gutter={'md'}>
						<GridCol span={9}>
							<Text>Selected Criterias</Text>
						</GridCol>
						<GridCol span={2}>
							<Text>Percent</Text>
						</GridCol>
					</Grid>
					<FormProvider {...listMethods}>
						<form onSubmit={listMethods.handleSubmit(onSubmitList)}>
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
												<KbNumber
													schema={{
														label: schema.label,
														name: `percent_${item._id}`,
														placeholder:
															schema.placeholder,
														validations:
															schema.validations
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
											onClick={() => deleteItem({item})}
											wrapperSize="43px"
										/>
									</GridCol>
								</Grid>
							))}

							<Flex justify={'end'}>
								<KbButton
									schema={{
										label: 'save',
										type: 'submit',
										fullWidth: false
									}}
								/>
							</Flex>
						</form>
					</FormProvider>
				</Flex>
			</KbListPrimaryCard>
		</GridCol>
	);
};
