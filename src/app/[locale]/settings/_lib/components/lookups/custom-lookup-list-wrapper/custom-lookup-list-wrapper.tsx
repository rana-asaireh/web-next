'use client';

import {Box, Card, Divider, Flex, SimpleGrid, Stack} from '@mantine/core';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {
	ILookupListWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import LookupsSecondaryListHeader from '../lookups-list-header/lookups-secondary-list-header';
import {useCustomLookupListWrapper} from '@settings/_lib/hooks/use-custom-lookup-list-wrapper';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {CITIES_LOOKUP_KEY} from '@settings/_lib/constants/lookups.constant';
import {KbListSecondaryCardLoading} from '@bloovo/web-core/ui';
import {BASE_LOOKUPS_API_LINK} from '@settings/_lib/constants/api';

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
	withTooltip,
	background,
	customPageKey,
	customSearchKey,
	customStatusKey,
	span,
	selectedItem,
	withCreateButton,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	onItemClick,
	setCreateModalTitle,
	ListItemComponent
}: ILookupListWrapperProps): React.ReactNode => {
	const {queryString, url, lookupType, lookupValue, buildLookupItemSchema} =
		useCustomLookupListWrapper({
			searchParams,
			icon,
			requiredPermissions,
			withActions,
			withBorder,
			withTooltip,
			t,
			onClickEditButton,
			onClickDeleteButton
		});

	const handleCreateLookupTitle = (): string => {
		return customPageKey?.includes(CITIES_LOOKUP_KEY)
			? 'city'
			: title?.toLowerCase() || '';
	};

	return (
		<Card p={0} bga="transparent">
			<Stack gap={0}>
				<LookupsSecondaryListHeader
					customSearchKey={customSearchKey}
					customStatusKey={customStatusKey}
					title={title as string}
					revalidateApiKey={
						`${BASE_LOOKUPS_API_LINK}/${lookupValue}?type=${lookupType}&sort=created_at:asc` ||
						(url as string)
					}
					t={t}
					withCreateButton={withCreateButton}
					onClickAddButton={() => {
						onClickAddButton();
						setCreateModalTitle?.(handleCreateLookupTitle());
					}}
				/>
				<Divider pb="0.5px" />

				{loading && !items?.length && (
					<KbListSecondaryCardLoading
						span={span ? {base: 12, xl: 6} : {base: 12}}
					/>
				)}

				<Stack gap="0" p={background ? 'md' : 0}>
					{!!items?.length && (
						<SimpleGrid
							cols={{base: 1, xl: span ?? 1}}
							spacing={background ? 'sm' : 0}
						>
							{items.map((item: ILookup) => {
								const itemSchema = buildLookupItemSchema({
									item
								});

								return (
									<Box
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
										{ListItemComponent ? (
											<ListItemComponent
												{...itemSchema}
												selected={
													selectedItem?._id ===
													item._id
												}
											/>
										) : (
											<KbListSecondaryCard
												{...itemSchema}
												background={background}
											/>
										)}
										{!span && <Divider />}
									</Box>
								);
							})}
						</SimpleGrid>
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
							customPageKey={customPageKey}
						/>
					</Flex>
				)}
			</Stack>
		</Card>
	);
};

export default CustomLookupListWrapper;
