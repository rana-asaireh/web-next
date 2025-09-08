'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {getDropdownItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {normalizeString} from '@core-adapter/_lib/utils/general';
import {
	ICountriesLookupWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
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
}: ICountriesLookupWrapperProps): ReactNode => {
	const t = useTranslations('lookups');
	const {lookupType} = useParams() ?? {};
	const normalizeType = normalizeString({text: lookupType as string});

	const {
		countries,
		countriesLoading,
		leftTitle,
		dependentDocs,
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
		showAddModal,
		showEditModal,
		selectedItem,
		setShowAddModal,
		setShowEditModal,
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
						onClickAddButton={() => setShowAddModal(true)}
						onClickEditButton={({item}) => {
							setSelectedItem(item as ILookup);
							setShowEditModal(true);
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
							withBorder={false}
							span={6}
							title={rightTitle}
							searchParams={searchParams}
							requiredPermissions={requiredPermissions}
							t={t}
							ListComponent={ListComponent}
							items={dependentDocs}
							isLoading={dependentLoading}
							pages={dependentPages}
							page={dependentPage || 1}
							onItemClick={() => {
								setSelectedLookupValue('cities');
							}}
							onClickAddButton={() => setShowAddModal(true)}
							onClickEditButton={({item}) => {
								setSelectedItem(item as ILookup);
								setShowEditModal(true);
							}}
							onClickDeleteButton={handleDelete}
						/>
					</GridCol>
				)}
			</Grid>

			{AddFormComponent && showAddModal && (
				<AddFormComponent
					t={t}
					opened={showAddModal}
					lookupType={normalizeType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					title={title}
					close={() => setShowAddModal(false)}
					formInputsSchema={formInputsSchema}
					SubmitFormComponent={SubmitFormComponent}
				/>
			)}

			{EditFormComponent && showEditModal && (
				<EditFormComponent
					t={t}
					opened={showEditModal}
					close={() => setShowEditModal(false)}
					item={selectedItem as ILookup}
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
