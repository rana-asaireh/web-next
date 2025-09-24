'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {getLookupsItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {
	ICountriesLookupWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {Grid, GridCol} from '@mantine/core';
import CustomLookupListWrapper from '@settings/_lib/components/lookups/custom-lookup-list-wrapper/custom-lookup-list-wrapper';
import useLookupValues from '@settings/_lib/hooks/use-lookup-values';
import useCountryDependentLookups from '@settings/_lib/hooks/use-country-dpendent-lookups';
import {PERMISSIONS} from '@settings/_lib/constants/lookups.constant';
import {LookupsType} from '@settings/_lib/models/lookups.type';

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
	const {lookupType} = useParams<{lookupType: LookupsType}>() ?? {};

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
		AddLookupFormComponent,
		EditLookupFormComponent,
		SubmitLookupFormComponent,
		formInputsSchema
	} =
		getLookupsItemConfig({
			lookupType,
			lookupValue
		}) || {};

	const {
		showAddModal,
		showEditModal,
		selectedItem,
		setShowAddModal,
		setShowEditModal,
		setSelectedItem,
		handleDelete
	} = useLookupValues({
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
						requiredPermissions={PERMISSIONS}
						withActions={withActions}
						t={t}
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
							requiredPermissions={PERMISSIONS}
							t={t}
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

			{AddLookupFormComponent && showAddModal && (
				<AddLookupFormComponent
					t={t}
					opened={showAddModal}
					lookupType={lookupType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					title={title}
					close={() => setShowAddModal(false)}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
				/>
			)}

			{EditLookupFormComponent && showEditModal && (
				<EditLookupFormComponent
					t={t}
					opened={showEditModal}
					close={() => setShowEditModal(false)}
					item={selectedItem as ILookup}
					lookupType={lookupType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
				/>
			)}
		</>
	);
};

export default CountriesLookupWrapper;
