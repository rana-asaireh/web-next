import React, {useMemo} from 'react';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, GridCol, Text, Typography} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {FieldArrayWithId, FormProvider} from 'react-hook-form';
import {ISortingCriteriaItem} from '@settings/_lib/models/sorting-criteria.interface';
import {useLocale, useTranslations} from 'next-intl';
import {getAddSortingCriteriaFormSchema} from '@settings/_lib/utils/sorting-criteria/add-sorting-criteria-form-schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {SETTINGS_SORTING_CRITERIA_PERMISSIONS} from '@settings/_lib/permissions/settings.sorting.criteria.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

export const AddCriteriaItem = ({
	appendItem,
	showTotalMessage,
	fields,
	sortingCriteria
}: {
	appendItem: ({name, percent}: ISortingCriteriaItem) => void;
	showTotalMessage: boolean;
	fields: FieldArrayWithId<{criteria: ISortingCriteriaItem[]}>[];
	sortingCriteria?: ISortingCriteriaItem[];
}): React.ReactElement => {
	const t = useTranslations('sorting_criteria');
	const locale = useLocale();
	const inputSchema = useMemo(
		() =>
			getAddSortingCriteriaFormSchema({
				t,
				locale,
				fields,
				sortingCriteria
			}),
		[t, locale, fields, sortingCriteria]
	);
	const methods = useZodForm<ISortingCriteriaItem>({
		inputSchema,
		defaultValues: {
			name: '',
			percent: ''
		}
	});
	const handleSubmit = (data: ISortingCriteriaItem) => {
		methods.reset({
			name: '',
			percent: ''
		});
		appendItem(data);
	};

	return (
		<GridCol span={{base: 12, lg: 4}} h={{base: '100%', lg: '100vh'}}>
			<KbListPrimaryCard>
				<Text mb="md" fw={500}>
					{t('add_items')}
				</Text>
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
							{showTotalMessage && (
								<Typography
									bg="warning.9"
									p="md"
									mt="md"
									bdrs="md"
									c="warning.5"
									fz="sm"
								>
									{t('total_percentage_should_equal_100')}
								</Typography>
							)}
							<KbProtected
								{...SETTINGS_SORTING_CRITERIA_PERMISSIONS.canUpdateSortingCriteriaSettings()}
							>
								<KbButton
									schema={{
										label: t('add'),
										type: 'submit',
										fullWidth: true,
										disabled: !methods.formState.isValid
									}}
								/>
							</KbProtected>
						</Flex>
					</form>
				</FormProvider>
			</KbListPrimaryCard>
		</GridCol>
	);
};
