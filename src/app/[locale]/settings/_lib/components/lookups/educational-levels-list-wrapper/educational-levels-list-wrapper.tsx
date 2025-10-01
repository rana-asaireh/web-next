'use client';

import {Divider, Flex, Stack, Text} from '@mantine/core';
import LookupsListHeader from '../lookups-list-header/lookups-list-header';
import {KbDraggableList, KbListSecondaryCard} from '@bloovo/web-core/ui';
import {IconArrowsMove} from '@tabler/icons-react';
import LookupsCustomItemCard from '../lookups-custom-item-card/lookups-custom-item-card';
import {
	ILookupListWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {useLookupListWrapper} from '@settings/_lib/hooks/use-lookup-list-wrapper';
import LookupsCustomItemCardLoading from '../lookups-custom-item-card/lookups-custom-item-card-loading';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import DraggableLookupHint from '@settings/_lib/components/draggable-lookup-hint/draggable-lookup-hint';

const EducationalLevelsListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	onReorder
}: ILookupListWrapperProps): React.ReactNode => {
	const {
		data,
		url,
		isLoading,
		lookupDocsList,
		items,
		setItems,
		buildLookupItemSharedProps
	} = useLookupListWrapper({
		searchParams,
		icon,
		requiredPermissions,
		listOrder: 'order:asc',
		t,
		onClickEditButton,
		onClickDeleteButton
	});

	const onHandleReorder = ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => {
		setItems(newItems);
		if (onReorder)
			onReorder({
				newItems,
				originalItems
			});
	};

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
				<DraggableLookupHint
					icon={
						<IconArrowsMove
							size={20}
							color="var(--mantine-primary-color-filled)"
						/>
					}
					message="lookup_levels_hint"
					translationNamespace="lookups"
				/>

				{isLoading && <LookupsCustomItemCardLoading />}
				<Stack gap="0">
					{!!items.length && (
						<KbDraggableList<ILookup>
							items={items}
							onReorder={(newItems) =>
								onHandleReorder({
									newItems,
									originalItems: lookupDocsList
								})
							}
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
									<Flex align="center" gap="30px">
										<Flex gap={2}>
											{handle}
											<Text size="md">{index + 1}</Text>
										</Flex>
										<Divider orientation="vertical" />
										<KbListSecondaryCard
											{...buildLookupItemSharedProps({
												item
											})}
										/>
									</Flex>
								</LookupsCustomItemCard>
							)}
						/>
					)}
				</Stack>
			</>
		</KbPrimaryListLayout>
	);
};

export default EducationalLevelsListWrapper;
