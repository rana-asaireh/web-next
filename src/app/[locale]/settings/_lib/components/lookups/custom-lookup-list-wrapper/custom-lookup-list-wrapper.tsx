'use client';

import {Box, Card, Divider, Flex, Grid, GridCol, Stack} from '@mantine/core';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {
	IDropdownLookupListWrapper,
	IElasticHit
} from '@settings/_lib/models/lookups.interface';
import Image from 'next/image';
import NoResultIcon from '@public/svg/no-result-icon-with-background.svg';
import LookupsSecondaryListHeader from '../lookups-list-header/lookups-secondary-list-header';
import {useCustomLookupListWrapper} from '@settings/_lib/hooks/use-custom-lookup-list-wrapper';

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
	ListComponent,
	onItemClick
}: IDropdownLookupListWrapper): React.ReactNode => {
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
							{items.map((item: IElasticHit) => (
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
									<ListComponent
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
						<KbNoResultWrapper
							icon={
								<Image
									src={NoResultIcon}
									alt="No results"
									width={145}
									height={145}
									priority
								/>
							}
							background="transparent"
							bold={true}
						/>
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
