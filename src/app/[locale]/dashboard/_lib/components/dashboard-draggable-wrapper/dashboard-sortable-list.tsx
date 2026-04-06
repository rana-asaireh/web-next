'use client';

import {
	DndContext,
	closestCenter,
	KeyboardSensor,
	PointerSensor,
	useSensor,
	useSensors,
	DragEndEvent,
	DragStartEvent,
	DragOverlay,
	defaultDropAnimationSideEffects
} from '@dnd-kit/core';
import {SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy} from '@dnd-kit/sortable';
import {ReactNode, useState} from 'react';
import {Box} from '@mantine/core';
import {DashboardSortableListProps} from '@dashboard/_lib/models/dashboard.interface';

const DashboardSortableList = ({
	items,
	onReorder,
	strategy = verticalListSortingStrategy,
	children
}: DashboardSortableListProps): ReactNode => {
	const sensors = useSensors(
		useSensor(PointerSensor),
		useSensor(KeyboardSensor, {
			coordinateGetter: sortableKeyboardCoordinates
		})
	);
	const [activeId, setActiveId] = useState<string | null>(null);

	const handleDragStart = (event: DragStartEvent) => {
		setActiveId(event.active.id as string);
	};

	const handleDragEnd = (event: DragEndEvent) => {
		const {active, over} = event;
		setActiveId(null);

		if (over && active.id !== over.id) {
			onReorder(active.id as string, over.id as string);
		}
	};

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCenter}
			onDragStart={handleDragStart}
			onDragEnd={handleDragEnd}
			onDragCancel={() => setActiveId(null)}
		>
			<SortableContext items={items.map((item) => item.id)} strategy={strategy}>
				{children}
			</SortableContext>

			<DragOverlay
				dropAnimation={{
					sideEffects: defaultDropAnimationSideEffects({
						styles: {active: {opacity: '0.4'}}
					})
				}}
			>
				{activeId ? (
					<Box
						bg="gray.0"
						mih="100px"
						h="100%"
						w="100%"
						opacity={0.8}
						bdrs="md"
						style={{
							border: '2px dashed var(--mantine-primary-color-filled)',
							boxShadow: 'var(--mantine-shadow-md)'
						}}
					/>
				) : null}
			</DragOverlay>
		</DndContext>
	);
};

export default DashboardSortableList;
