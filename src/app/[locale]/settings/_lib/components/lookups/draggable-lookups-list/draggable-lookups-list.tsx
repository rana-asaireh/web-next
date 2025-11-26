'use client';

import {Divider, Flex, Stack, Text} from '@mantine/core';
import {KbDraggableList} from '@bloovo/web-core/ui';
import {IconArrowsMove} from '@tabler/icons-react';
import LookupsCustomItemCard from '../lookups-custom-item-card/lookups-custom-item-card';
import LookupsCustomItemCardLoading from '../lookups-custom-item-card/lookups-custom-item-card-loading';
import DraggableLookupHint from '@settings/_lib/components/draggable-lookup-hint/draggable-lookup-hint';
import {
	IDraggableLookupsListProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {ReactNode} from 'react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';

const DraggableLookupsList = ({
	isLoading,
	items,
	lookupDocsList,
	buildLookupItemSchema,
	onHandleReorder
}: IDraggableLookupsListProps): ReactNode => {
	return (
		<Stack>
			{!!items?.length && (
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
			)}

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
								<Flex align="center" gap="0">
									<Flex gap={2} miw="70px">
										{handle}
										<Text size="md">{index + 1}</Text>
									</Flex>
									<Divider orientation="vertical" />
									<KbListSecondaryCard
										{...buildLookupItemSchema({item})}
									/>
								</Flex>
							</LookupsCustomItemCard>
						)}
					/>
				)}
			</Stack>
		</Stack>
	);
};

export default DraggableLookupsList;
