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
import {restrictToParentElement} from '@dnd-kit/modifiers';
import {SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy} from '@dnd-kit/sortable';
import {ReactNode, useState, createContext} from 'react';
import {Box} from '@mantine/core';
import {DashboardSortableListProps} from '@dashboard/_lib/models/dashboard.interface';

export const DashboardDragContext = createContext<{activeId: string | null}>({activeId: null});

const DashboardSortableList = ({
	items,
	onReorder,
	strategy = verticalListSortingStrategy,
	restrictToParent = false,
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
			modifiers={restrictToParent ? [restrictToParentElement] : []}
		>
			<SortableContext items={items.map((item) => item.key)} strategy={strategy}>
				<DashboardDragContext.Provider value={{activeId}}>{children}</DashboardDragContext.Provider>
			</SortableContext>

			<DragOverlay
				zIndex={99}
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
