'use client';

import {Box, Card, Divider, Flex, Grid, GridCol, Stack} from '@mantine/core';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {
	ILookupListWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import LookupsSecondaryListHeader from '../lookups-list-header/lookups-secondary-list-header';
import {useCustomLookupListWrapper} from '@settings/_lib/hooks/use-custom-lookup-list-wrapper';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import {KbListSecondaryCard} from '@bloovo/web-core/ui';

const CustomLookupListWrapper = ({
	title,
	searchParams,
	icon,
	requiredPermissions,
	items,
	isLoading: loading,
	pages,
	page,
	withActions,
	withBorder,
	background,
	pageKey,
	searchKey,
	statusKey,
	span,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	onItemClick
}: ILookupListWrapperProps): React.ReactNode => {
	const {queryString, url, buildSharedProps} = useCustomLookupListWrapper({
		searchParams,
		icon,
		requiredPermissions,
		withActions,
		withBorder,
		t,
		onClickEditButton,
		onClickDeleteButton
	});

	return (
		<Card p={0}>
			<Stack>
				<LookupsSecondaryListHeader
					searchKey={searchKey}
					statusKey={statusKey}
					title={title as string}
					revalidateApiKey={url as string}
					requiredPermissions={requiredPermissions?.add}
					t={t}
					onClickAddButton={onClickAddButton}
				/>
				<Divider />
				<Stack gap="0" p={background ? 'md' : 0}>
					{!!items?.length && (
						<Grid gutter="sm">
							{items.map((item: ILookup) => (
								<GridCol
									span={{base: span ?? 12}}
									key={item._id}
									onClick={
										onItemClick
											? () => onItemClick(item)
											: undefined
									}
									style={
										onItemClick
											? {cursor: 'pointer'}
											: undefined
									}
								>
									<KbListSecondaryCard
										{...buildSharedProps({item})}
										background={background}
									/>
									{!span && <Divider />}
								</GridCol>
							))}
						</Grid>
					)}
				</Stack>

				{!loading && !items?.length && (
					<Box h={{xs: '70vh'}}>
						<KbNoResultWrapper />
					</Box>
				)}

				{!loading && !!pages && (
					<Flex justify="flex-end" mt="lg" p="md">
						<KbPagination
							pages={pages}
							page={page || 1}
							queryString={queryString}
							pageKey={pageKey}
						/>
					</Flex>
				)}
			</Stack>
		</Card>
	);
};

export default CustomLookupListWrapper;
