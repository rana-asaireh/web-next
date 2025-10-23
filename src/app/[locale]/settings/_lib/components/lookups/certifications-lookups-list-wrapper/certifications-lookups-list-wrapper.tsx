'use client';

import {Box, SimpleGrid} from '@mantine/core';
import LookupsListHeader from '../lookups-list-header/lookups-list-header';
import {
	ILookupListWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {useLookupListWrapper} from '@settings/_lib/components/lookups/hooks/use-lookup-list-wrapper';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import AlphabetFilter from '@settings/_lib/components/alphabet-filter/alphabet-filter';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';

const CertificationsLookupsListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton
}: ILookupListWrapperProps): React.ReactNode => {
	const {data, url, isLoading, lookupDocsList, buildLookupItemSchema} =
		useLookupListWrapper({
			searchParams,
			icon,
			requiredPermissions,
			t,
			onClickEditButton,
			onClickDeleteButton
		});

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={lookupDocsList?.length}
			page={data?.page}
			pages={data?.pages}
			numberOfCards={30}
			span={{base: 12, sm: 6, lg: 4}}
			searchResetConfig={{
				keepQueryParams: ['record_status'],
				canReset: true
			}}
			headerSecondaryChildren={
				<LookupsListHeader
					t={t}
					onClickAddButton={onClickAddButton}
					revalidateApiKey={url as string}
					requiredPermissions={requiredPermissions}
				/>
			}
			subHeaderChildren={
				<Box mb="md">
					<AlphabetFilter />
				</Box>
			}
		>
			{!!lookupDocsList?.length && (
				<SimpleGrid spacing="sm" cols={{base: 1, sm: 2, lg: 3}}>
					{lookupDocsList.map((item: ILookup) => (
						<KbListSecondaryCard
							key={item._id}
							{...buildLookupItemSchema({item})}
						/>
					))}
				</SimpleGrid>
			)}
		</KbPrimaryListLayout>
	);
};

export default CertificationsLookupsListWrapper;
