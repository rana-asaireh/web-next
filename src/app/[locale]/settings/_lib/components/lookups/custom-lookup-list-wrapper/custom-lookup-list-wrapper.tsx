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
	withRadius = true,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	onItemClick
}: ILookupListWrapperProps): React.ReactNode => {
	const {queryString, url, buildLookupItemSchema} =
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

	return (
		<Card p={0} bga="transparent">
			<Stack gap={0}>
				<LookupsSecondaryListHeader
					customSearchKey={customSearchKey}
					customStatusKey={customStatusKey}
					title={title as string}
					revalidateApiKey={url as string}
					t={t}
					withCreateButton={withCreateButton}
					onClickAddButton={onClickAddButton}
				/>
				<Divider pb="0.5px" />
				<Stack gap="0" p={background ? 'md' : 0}>
					{!!items?.length && (
						<SimpleGrid
							cols={{base: 1, lg: span ?? 1}}
							spacing={background ? 'sm' : 0}
						>
							{items.map((item: ILookup) => (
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
									<KbListSecondaryCard
										{...buildLookupItemSchema({item})}
										background={
											background
												? background
												: selectedItem?._id === item._id
													? 'primary.1'
													: undefined
										}
										wrapperRadius={
											withRadius ? 'sm' : 'none'
										}
									/>
									{!span && <Divider />}
								</Box>
							))}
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
