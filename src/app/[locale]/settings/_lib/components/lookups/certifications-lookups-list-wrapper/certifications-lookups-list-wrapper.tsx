'use client';

import {Grid, GridCol, Stack} from '@mantine/core';
import LookupsListHeader from '../lookups-list-header/lookups-list-header';
import {
	ILookupListWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {useLookupListWrapper} from '@settings/_lib/hooks/use-lookup-list-wrapper';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {
	KbListSecondaryCard,
	KbListSecondaryCardLoading
} from '@bloovo/web-core/ui';
import AlphabetFilter from '@settings/_lib/components/alphabet-filter/alphabet-filter';

const CertificationsLookupsListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton
}: ILookupListWrapperProps): React.ReactNode => {
	const {data, url, isLoading, lookupDocsList, buildSharedProps} =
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
			headerSecondaryChildren={
				<LookupsListHeader
					t={t}
					onClickAddButton={onClickAddButton}
					revalidateApiKey={url as string}
					requiredPermissions={requiredPermissions?.add}
				/>
			}
		>
			<>
				<AlphabetFilter />
				{isLoading && <KbListSecondaryCardLoading />}
				<Stack gap="0">
					{!!lookupDocsList?.length && (
						<Grid gutter="sm">
							{lookupDocsList.map((item: ILookup) => (
								<GridCol span={{sm: 6, lg: 4}} key={item._id}>
									<KbListSecondaryCard
										{...buildSharedProps({item})}
									/>
								</GridCol>
							))}
						</Grid>
					)}
				</Stack>
			</>
		</KbPrimaryListLayout>
	);
};

export default CertificationsLookupsListWrapper;
