'use client';

import {DashboardDraggableWrapperProps} from '@dashboard/_lib/models/dashboard.interface';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';
import {Box, Flex, Text} from '@mantine/core';
import {IconGripVertical, IconEye, IconEyeOff} from '@tabler/icons-react';
import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';

const DashboardDraggableWrapper = ({
	id,
	isHidden,
	children,
	isEditMode,
	onToggleVisibility
}: DashboardDraggableWrapperProps): ReactNode => {
	const {attributes, listeners, setNodeRef, transform, transition, isDragging} = useSortable({id});
	const t = useTranslations('dashboard');

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
		opacity: isDragging ? 0.5 : 1,
		position: 'relative' as const,
		zIndex: isDragging ? 100 : 1
	};

	if (!isEditMode && isHidden) {
		return null;
	}

	return (
		<Box ref={setNodeRef} style={style} h="100%">
			{isEditMode ? (
				<Flex
					direction="column"
					h="100%"
					style={{
						border: '1px dashed var(--mantine-color-violet-3)',
						borderRadius: 'var(--mantine-radius-sm)',
						overflow: 'hidden'
					}}
				>
					<Flex
						justify="space-between"
						align="center"
						px="md"
						py="xs"
						bg="violet.0"
						style={{
							borderBottom: '1px dashed var(--mantine-color-violet-3)',
							flexShrink: 0
						}}
					>
						<Flex
							align="center"
							gap="xs"
							{...attributes}
							{...listeners}
							style={{cursor: 'grab', userSelect: 'none', flex: 1}}
						>
							<IconGripVertical size={16} color="var(--mantine-color-violet-5)" />
							<Text size="sm" c="violet.7" fw={500}>
								{t('drag_to_reorder')}
							</Text>
						</Flex>
						<KbButton
							schema={{
								variant: 'linkOutline',
								size: 'sm',
								fullWidth: false,
								leftSection: isHidden ? <IconEye size={14} /> : <IconEyeOff size={14} />,
								label: isHidden ? t('show') : t('hide')
							}}
							onClick={(e) => {
								e.stopPropagation();
								onToggleVisibility();
							}}
						/>
					</Flex>
					<Box style={{opacity: isHidden ? 0.4 : 1, flex: 1, minHeight: 0}}>{children}</Box>
				</Flex>
			) : (
				<Box h="100%">{children}</Box>
			)}
		</Box>
	);
};

export default DashboardDraggableWrapper;
