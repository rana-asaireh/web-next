import {Card, ScrollArea, Stack, Title} from '@mantine/core';
import {ReactNode} from 'react';
import ExportableField from './exportable-field';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {ExportableFieldsSkeleton} from './exportable-fields-loading';

const ExportableFieldsList = ({
	title,
	fields,
	isLoadingFields
}: {
	title: string;
	fields: IExportableField[];
	isLoadingFields?: boolean;
}): ReactNode => {
	return (
		<Stack gap="sm" miw="40%">
			<Card radius="sm">
				<Title fz={18}>{title}</Title>
			</Card>
			{!isLoadingFields && (
				<ScrollArea h="80vh">
					<Stack gap="xs">
						{fields?.map((field, index) => (
							<ExportableField
								key={field._id}
								field={{
									...field,
									index: index + 1
								}}
							/>
						))}
					</Stack>
				</ScrollArea>
			)}
			{isLoadingFields && <ExportableFieldsSkeleton />}
		</Stack>
	);
};

export default ExportableFieldsList;
