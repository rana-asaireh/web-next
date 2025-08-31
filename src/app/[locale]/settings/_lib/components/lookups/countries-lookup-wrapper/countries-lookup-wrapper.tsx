'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {IElasticHit} from '@settings/_lib/models/lookups.interface';
import {Grid, GridCol} from '@mantine/core';
import CustomLookupListWrapper from '@settings/_lib/components/lookups/custom-lookup-list-wrapper/custom-lookup-list-wrapper';
import useDropdownValues from '@settings/_lib/hooks/use-dropdown-values';
import useCountryDependentLookups from '@settings/_lib/hooks/use-country-dpendent-lookups';

const CountriesLookupWrapper = ({
	searchParams,
	lookupValue,
	dependentMode,
	withActions,
	title,
	pageKey,
	searchKey,
	statusKey
}: {
	searchParams: Record<string, string | string[]>;
	lookupValue: string;
	dependentMode: string;
	withActions?: boolean;
	title?: string;
	pageKey?: string;
	searchKey?: string;
	statusKey?: string;
}): ReactNode => {
	const t = useTranslations('lookups');
	const {lookupType} = useParams() ?? {};
	const normalizeType = normalizeString({text: lookupType as string});

	const {
		countries,
		countriesLoading,
		leftTitle,
		dependent,
		dependentLoading,
		rightTitle,
		selectedCountry,
		countriesPages,
		countriesPage,
		dependentPages,
		dependentPage,
		selectedLookupValue,
		onSelectCountry,
		setSelectedLookupValue
	} = useCountryDependentLookups({
		searchParams,
		dependentMode,
		pageKey,
		searchKey,
		statusKey,
		t
	});

	const {
		requiredPermissions,
		AddFormComponent,
		EditFormComponent,
		ListComponent,
		SubmitFormComponent,
		formInputsSchema
	} =
		getDropdownItemConfig({
			lookupType: normalizeType,
			lookupValue: lookupValue
		}) || {};

	const {
		openAdd,
		openEdit,
		selectedItem,
		setOpenAdd,
		setOpenEdit,
		setSelectedItem,
		handleDelete
	} = useDropdownValues({
		searchParams,
		t,
		normalizeValue: lookupValue as string
	});

	return (
		<>
			<Grid>
				<GridCol span={{md: 6}}>
					<CustomLookupListWrapper
						title={leftTitle}
						searchParams={searchParams}
						requiredPermissions={requiredPermissions}
						withActions={withActions}
						t={t}
						ListComponent={ListComponent}
						items={countries}
						isLoading={countriesLoading}
						pages={countriesPages}
						page={countriesPage || 1}
						onItemClick={(item) => {
							onSelectCountry({item});
							setSelectedLookupValue('countries');
						}}
						onClickAddButton={() => setOpenAdd(true)}
						onClickEditButton={({item}) => {
							setSelectedItem(item as IElasticHit);
							setOpenEdit(true);
						}}
						onClickDeleteButton={handleDelete}
					/>
				</GridCol>

				{!!selectedCountry?.item && (
					<GridCol span={{md: 6}}>
						<CustomLookupListWrapper
							background="primary.0"
							pageKey={pageKey}
							searchKey={searchKey}
							statusKey={statusKey}
							withBorder={true}
							title={rightTitle}
							searchParams={searchParams}
							requiredPermissions={requiredPermissions}
							t={t}
							ListComponent={ListComponent}
							items={dependent}
							isLoading={dependentLoading}
							pages={dependentPages}
							page={dependentPage || 1}
							onItemClick={() => {
								setSelectedLookupValue('cities');
							}}
							onClickAddButton={() => setOpenAdd(true)}
							onClickEditButton={({item}) => {
								setSelectedItem(item as IElasticHit);
								setOpenEdit(true);
							}}
							onClickDeleteButton={handleDelete}
						/>
					</GridCol>
				)}
			</Grid>

			{AddFormComponent && openAdd && (
				<AddFormComponent
					t={t}
					opened={openAdd}
					lookupType={normalizeType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					title={title}
					close={() => setOpenAdd(false)}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitFormComponent}
				/>
			)}

			{EditFormComponent && openEdit && (
				<EditFormComponent
					t={t}
					opened={openEdit}
					close={() => setOpenEdit(false)}
					item={selectedItem as IElasticHit}
					lookupType={normalizeType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitFormComponent}
				/>
			)}
		</>
	);
};

export default CountriesLookupWrapper;
