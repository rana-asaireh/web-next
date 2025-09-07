'use client';

import {Box, Divider, Flex, Grid, GridCol, Stack, Text} from '@mantine/core';
import LookupsListHeader from '../lookups-list-header/lookups-list-header';
import {
	KbListSecondaryCardLoading,
	KbNoResultWrapper,
	KbDraggableList
} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {IconArrowsMove} from '@tabler/icons-react';
import LookupsCustomItemCard from '../lookups-custom-item-card/lookups-custom-item-card';
import {
	IDropdownLookupListWrapper,
	IElasticHit
} from '@settings/_lib/models/lookups.interface';
import {useLookupListWrapper} from '@settings/_lib/hooks/use-lookup-list-wrapper';
import LookupsCustomItemCardLoading from '../lookups-custom-item-card/lookups-custom-item-card-loading';

const LookupsListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	isDragList = false,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	onReorder,
	ListComponent
}: IDropdownLookupListWrapper): React.ReactNode => {
	const {
		queryString,
		data,
		url,
		isLoading,
		lookupDocsList,
		items,
		setItems,
		buildSharedProps
	} = useLookupListWrapper({
		searchParams,
		icon,
		requiredPermissions,
		isDragList,
		t,
		onClickEditButton,
		onClickDeleteButton
	});

	return (
		<Stack gap="xs">
			<LookupsListHeader
				t={t}
				onClickAddButton={onClickAddButton}
				revalidateApiKey={url as string}
				requiredPermissions={requiredPermissions?.add}
			/>

			{isLoading && !isDragList && <KbListSecondaryCardLoading />}
			{isLoading && isDragList && <LookupsCustomItemCardLoading />}

			{isDragList
				? !!items.length && (
					<KbDraggableList<IElasticHit>
						items={items}
						onReorder={(newItems) => {
							setItems(newItems);
							if (onReorder)
								onReorder({
									newItems,
									originalItems: lookupDocsList
								});
						}}
						getId={(item) => item._id}
						dragOnWholeItem={true}
						renderDragItem={({listeners, attributes}) => (
							<Flex
								{...listeners}
								{...attributes}
								align="center"
								p="xs"
								style={{cursor: 'move'}}
							>
								<IconArrowsMove size={16} />
							</Flex>
						)}
						renderItem={(item, index, handle) => (
							<LookupsCustomItemCard key={item._id}>
								<Flex align="center" gap="md">
									<Flex gap={3}>
										{handle}
										<Text fz="xl">{index + 1}</Text>
									</Flex>
									<Divider orientation="vertical" />
									<ListComponent
										{...buildSharedProps({item})}
									/>
								</Flex>
							</LookupsCustomItemCard>
						)}
					/>
				)
				: !!lookupDocsList.length && (
					<Grid gutter="sm">
						{lookupDocsList.map((item: IElasticHit) => (
							<GridCol span={{sm: 6, lg: 4}} key={item._id}>
								<ListComponent
									{...buildSharedProps({item})}
								/>
							</GridCol>
						))}
					</Grid>
				)}

			{!isLoading && !lookupDocsList.length && (
				<Box h={{xs: '70vh'}}>
					<KbNoResultWrapper />
				</Box>
			)}

			{!isLoading && !!data?.pages && (
				<Flex justify="flex-end" mt="lg">
					<KbPagination
						pages={data?.pages}
						page={data?.page}
						queryString={queryString}
					/>
				</Flex>
			)}
		</Stack>
	);
};

export default LookupsListWrapper;
