import React from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, GridCol, Text, Typography} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {FieldArrayWithId, FormProvider} from 'react-hook-form';
import {ISortingCriteriaItem} from '@settings/_lib/models/sorting-criteria.interface';
import {useLocale, useTranslations} from 'next-intl';
import {getAddSortingCriteriaFormSchema} from '@settings/_lib/utils/add-sorting-criteria-form-schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

export const AddCriteriaItem = ({
	appendItem,
	totalPercentages,
	fields
}: {
	appendItem: ({name, percent}: ISortingCriteriaItem) => void;
	totalPercentages: number;
	fields: FieldArrayWithId<{criteria: ISortingCriteriaItem[]}>[];
}): React.ReactElement => {
	const t = useTranslations('sorting_criteria');

	const locale = useLocale();
	const inputSchema = getAddSortingCriteriaFormSchema({t, locale, fields});
	const methods = useZodForm<ISortingCriteriaItem>({
		inputSchema
	});
	const handleSubmit = (data: ISortingCriteriaItem) => {
		methods.reset({});
		appendItem(data);
	};

	return (
		<GridCol span={4} h="100vh">
			<KbListPrimaryCard>
				<Text mb="md">{t('add_items')}</Text>
				<FormProvider {...methods}>
					<form onSubmit={methods.handleSubmit(handleSubmit)}>
						<Flex gap="md" direction="column">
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
							{totalPercentages > 100 && (
								<Typography
									bg="warning.9"
									p="md"
									mt="md"
									bdrs="md"
									c="warning.5"
									fz="sm"
								>
									Total Percentage Should Equal 100
								</Typography>
							)}
							<KbButton
								schema={{
									label: t('add'),
									type: 'submit',
									fullWidth: true,
									disabled:
										!methods.formState.isValid ||
										totalPercentages > 100
								}}
							/>
						</Flex>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</GridCol>
	);
};
