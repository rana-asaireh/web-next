import React from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, GridCol, Text} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {FormProvider} from 'react-hook-form';
import {ISortingCriteriaAdd} from '@settings/_lib/models/sorting-criteria.interface';
import {useTranslations} from 'next-intl';

export const AddCriteriaItem = ({
	inputSchema,
	methods,
	onSubmit
}: ISortingCriteriaAdd): React.ReactElement => {
	const t = useTranslations('sorting_criteria');

	return (
		<GridCol span={4} h="100vh">
			<KbListPrimaryCard>
				<Text mb="md">{t('add_items')}</Text>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(onSubmit)}>
						<Flex gap={'md'} direction={'column'}>
							{inputSchema?.map(
								({component: Component, ...schema}) => (
									<GridCol key={schema.name} m={0} p={0}>
										{Component ? (
											<Component schema={schema} />
										) : (
											<KbInputsRenderer
												inputSchema={schema}
											/>
										)}
									</GridCol>
								)
							)}
							<KbButton
								schema={{
									label: t('add'),
									type: 'submit',
									fullWidth: true
								}}
							/>
						</Flex>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</GridCol>
	);
};
