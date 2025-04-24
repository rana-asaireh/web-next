'use client';

import React from 'react';
import {Accordion} from '@mantine/core';
import JbPrimaryFilterSection from './jb-primary-filter-section';
import {FormProvider, useForm} from 'react-hook-form';
import {IJbPrimaryFiltersSchema} from './models/jb-primary-filter.interface';
import useUpdateQueryParams from './hooks/use-update-query-params';
import useJbPrimaryFilterStatus from './hooks/use-jb-primary-filter-status';
import {useTranslations} from 'next-intl';
import useSearchAggregations from './hooks/use-search-aggregations';
import {PrimaryFilterListType} from './models/jb-primary-filter.type';
import useUpdateQueryOnSubmit from './hooks/use-update-query-on-submit';
import JbPrimaryFilterFooter from './jb-primary-filter-footer';

const JbPrimaryFilter: React.FC<{
	filtersSchema: IJbPrimaryFiltersSchema[];
	searchData?: PrimaryFilterListType;
	updateOnSubmit?: boolean;
}> = ({filtersSchema, searchData, updateOnSubmit = false}) => {
	const t = useTranslations('filter');
	const methods = useForm();
	const {openedFilterSections, handleAccordionChange} =
		useJbPrimaryFilterStatus({filtersSchema});
	const {onFilterFormSubmit} = useUpdateQueryOnSubmit();

	const {filterSchema: updatedFilterSchema, handleSetLatestActiveFilter} =
		useSearchAggregations({
			aggregations: searchData?.aggregation,
			filtersSchema,
			watch: methods.watch,
			resetField: methods.resetField
		});

	useUpdateQueryParams({
		watch: methods.watch,
		setValue: methods.setValue,
		reset: methods.reset,
		fields: filtersSchema,
		updateOnSubmit
	});

	const isFilterSectionOpened = (filterName: string): boolean => {
		return openedFilterSections?.includes(filterName);
	};

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onFilterFormSubmit)}>
				<Accordion
					px="md"
					multiple
					value={openedFilterSections}
					onChange={handleAccordionChange}
					chevronSize={20}
				>
					{updatedFilterSchema?.map(
						(filter: IJbPrimaryFiltersSchema) => (
							<JbPrimaryFilterSection
								key={filter.name}
								filterSectionSchema={filter}
								isOpen={isFilterSectionOpened(filter.name)}
								handleSetLatestActiveFilter={
									handleSetLatestActiveFilter
								}
							/>
						)
					)}
				</Accordion>
				{updateOnSubmit && (
					<JbPrimaryFilterFooter methods={methods} t={t} />
				)}
			</form>
		</FormProvider>
	);
};
export default JbPrimaryFilter;
