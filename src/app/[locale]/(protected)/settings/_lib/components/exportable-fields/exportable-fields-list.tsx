import {Card, Center, ScrollArea, Stack, Title} from '@mantine/core';
import React, {ReactNode, useMemo} from 'react';
import ExportableField from './exportable-field';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {ExportableFieldsSkeleton} from './exportable-fields-loading';
import {KbDraggableList} from '@bloovo/web-core/ui';
import {useMediaQuery} from '@mantine/hooks';
import {SCREEN_BREAK_POINTS} from '@bloovo/web-core/theme';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';

/**
 * @description
 * Displays exportable or excluded fields.
 * - If withActions = true → allows drag and drop
 * - If withActions = false → renders static list
 */
const ExportableFieldsList = ({
	title,
	fields,
	isLoadingFields,
	withActions,
	setFields,
	onReorder
}: {
	title: string;
	fields: IExportableField[];
	isLoadingFields?: boolean;
	withActions?: boolean;
	setFields?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
	onReorder?: (items: IExportableField[]) => void;
}): ReactNode => {
	const isSmallScreen = useMediaQuery(`(max-width: ${SCREEN_BREAK_POINTS.sm})`);
	const isEmptyList = !fields.length;

	const renderedFieldsList = useMemo(() => {
		if (withActions) {
			return (
				<KbDraggableList
					items={fields}
					getId={({_id}) => _id}
					onReorder={onReorder}
					dragOnWholeItem={true}
					renderItem={(field, index, dragHandle, isDragging) => (
						<ExportableField
							key={field._id}
							field={{...field, index: index + 1}}
							withActions={withActions}
							dragHandle={dragHandle}
							includedCount={fields.length}
							isDragging={isDragging}
							setIncludedList={setFields}
						/>
					)}
				/>
			);
		}

		return (
			<Stack gap="xs">
				{fields.map((field, index) => (
					<ExportableField key={field._id} field={{...field, index: index + 1}} />
				))}
			</Stack>
		);
	}, [fields, withActions, onReorder, setFields]);

	if (isLoadingFields) return <ExportableFieldsSkeleton />;

	return (
		<Stack gap="sm">
			<Card radius="sm">
				<Title fz={18} fw={500}>
					{title}
				</Title>
			</Card>

			{isEmptyList ? (
				<Center h={isSmallScreen ? '40vh' : '80vh'}>
					<KbNoResultWrapper />
				</Center>
			) : isSmallScreen ? (
				<ScrollArea.Autosize mah="40vh">{renderedFieldsList}</ScrollArea.Autosize>
			) : (
				<ScrollArea h="80vh">{renderedFieldsList}</ScrollArea>
			)}
		</Stack>
	);
};

export default ExportableFieldsList;
