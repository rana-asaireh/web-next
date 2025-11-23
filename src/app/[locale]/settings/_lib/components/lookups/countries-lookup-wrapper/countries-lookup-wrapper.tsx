'use client';

import {ReactNode, useState} from 'react';
import {useTranslations} from 'next-intl';
import {getLookupsItemConfig} from '@settings/_lib/utils/lookups';
import {useParams} from 'next/navigation';
import {
	ICountriesLookupWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {SimpleGrid} from '@mantine/core';
import CustomLookupList from '@settings/_lib/components/lookups/custom-lookup-list/custom-lookup-list';
import useLookupValues from '@settings/_lib/components/lookups/hooks/use-lookup-values';
import useCountryDependentLookups from '@settings/_lib/components/lookups/hooks/use-country-dpendent-lookups';
import {
	CITIES_LOOKUP_KEY,
	COUNTRIES_LOOKUP_KEY
} from '@settings/_lib/constants/lookups.constant';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';
import {CountryCustomLookupItem} from '../country-custom-lookup-item/country-custom-lookup-item';
import {KbListSecondaryCard} from '@bloovo/web-core/ui';
import {buildLookupPermissionMethods} from '@settings/_lib/permissions/settings.lookups.permissions';

const CountriesLookupWrapper = ({
	searchParams,
	lookupValue,
	dependentMode,
	withActions,
	title,
	customPageKey,
	customSearchKey,
	customStatusKey
}: ICountriesLookupWrapperProps): ReactNode => {
	const countriesTranslations = useTranslations('countries_lookups');
	const citiesUniversitiesTranslations = useTranslations(
		'cities_universities_lookups'
	);
	const {lookupType} = useParams<{lookupType: LookupsType}>() ?? {};
	const [createModalTitle, setCreateModalTitle] = useState<string>(
		title || ''
	);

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
		customPageKey,
		customSearchKey,
		customStatusKey,
		t: countriesTranslations
	});

	const {
		AddLookupFormComponent,
		EditLookupFormComponent,
		SubmitLookupFormComponent,
		formInputsSchema,
		permissionsKey
	} =
		getLookupsItemConfig({
			lookupType,
			lookupValue:
				selectedLookupValue == dependentMode
					? dependentMode
					: lookupValue
		}) || {};

	const {
		isAddLookupModalShown,
		isEditLookupModalShown,
		selectedItem,
		setShowAddLookupModal,
		setShowEditLookupModal,
		setSelectedItem,
		handleDelete
	} = useLookupValues({
		searchParams,
		t: countriesTranslations,
		normalizeValue: selectedLookupValue as LookupsValues
	});

	const lookupPermissions = buildLookupPermissionMethods({
		lookupKey: permissionsKey ?? lookupValue
	});

	const cityPermissions = buildLookupPermissionMethods({
		lookupKey: CITIES_LOOKUP_KEY
	});

	const requiredPermissions = {
		add: lookupPermissions.canAddLookupItem().requiredPermissions,
		edit: lookupPermissions.canEditLookupItem().requiredPermissions,
		deleteRestore:
			lookupPermissions.canDeleteLookupItem().requiredPermissions
	};

	const citiesRequiredPermissions = {
		add: cityPermissions.canAddLookupItem().requiredPermissions,
		edit: cityPermissions.canEditLookupItem().requiredPermissions,
		deleteRestore: cityPermissions.canDeleteLookupItem().requiredPermissions
	};

	return (
		<>
			<SimpleGrid cols={{base: 1, lg: 2}}>
				<CustomLookupList
					title={leftTitle}
					customSearchKey="term"
					customStatusKey="record_status"
					searchParams={searchParams}
					requiredPermissions={requiredPermissions}
					withActions={withActions}
					withTooltip={false}
					withCreateButton={
						!!customSearchKey?.includes(CITIES_LOOKUP_KEY)
					}
					t={countriesTranslations}
					items={countries}
					isLoading={countriesLoading}
					pages={countriesPages}
					page={countriesPage || 1}
					selectedItem={selectedCountry?.item}
					onItemClick={(item) => {
						onSelectCountry({item});
						setSelectedLookupValue(COUNTRIES_LOOKUP_KEY);
					}}
					onClickAddButton={() => {
						setSelectedLookupValue(COUNTRIES_LOOKUP_KEY);
						setShowAddLookupModal(true);
					}}
					onClickEditButton={({item}) => {
						setSelectedItem(item as ILookup);
						setShowEditLookupModal(true);
					}}
					onClickDeleteButton={handleDelete}
					ListItemComponent={CountryCustomLookupItem}
				/>

				{!!selectedCountry?.item && (
					<CustomLookupList
						background="primary.1"
						customPageKey={customPageKey}
						customSearchKey={customSearchKey}
						customStatusKey={customStatusKey}
						withBorder={false}
						span={2}
						title={rightTitle}
						searchParams={searchParams}
						requiredPermissions={
							lookupValue === COUNTRIES_LOOKUP_KEY
								? citiesRequiredPermissions
								: requiredPermissions
						}
						t={citiesUniversitiesTranslations}
						items={dependentDocs}
						isLoading={dependentLoading}
						pages={dependentPages}
						page={dependentPage || 1}
						setCreateModalTitle={setCreateModalTitle}
						onItemClick={() => {
							setSelectedLookupValue(
								dependentMode as LookupsValues
							);
						}}
						onClickAddButton={() => {
							setShowAddLookupModal(true);
							setSelectedLookupValue(
								dependentMode as LookupsValues
							);
						}}
						onClickEditButton={({item}) => {
							setSelectedItem(item as ILookup);
							setShowEditLookupModal(true);
						}}
						onClickDeleteButton={handleDelete}
						ListItemComponent={KbListSecondaryCard}
					/>
				)}
			</SimpleGrid>

			{AddLookupFormComponent && (
				<AddLookupFormComponent
					t={countriesTranslations}
					opened={isAddLookupModalShown}
					lookupType={lookupType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					title={
						selectedLookupValue === COUNTRIES_LOOKUP_KEY
							? 'country'
							: createModalTitle
					}
					close={() => setShowAddLookupModal(false)}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
					selectedItemId={selectedCountry?.item?._id}
				/>
			)}

			{EditLookupFormComponent && (
				<EditLookupFormComponent
					t={countriesTranslations}
					opened={isEditLookupModalShown}
					close={() => setShowEditLookupModal(false)}
					item={selectedItem as ILookup}
					lookupType={lookupType}
					normalizeLookupValue={selectedLookupValue || lookupValue}
					formInputsSchema={formInputsSchema}
					SubmitLookupFormComponent={SubmitLookupFormComponent}
					selectedItemId={selectedCountry?.item?._id}
				/>
			)}
		</>
	);
};

export default CountriesLookupWrapper;
