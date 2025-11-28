// admin-user-base-fields-form.tsx (refactored)
import {Flex, Grid, Text} from '@mantine/core';
import {KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {Fragment, ReactNode} from 'react';
import {useWatch, UseFormReturn} from 'react-hook-form';

interface AdminUserBaseFieldsFormProps {
	baseSchema: InputSchema[];
	hiringManagerSchema: InputSchema[];
	isHiringManagerSelected: (roles: string[] | string | undefined) => boolean;
	methods?: UseFormReturn; // optional if you want; or import from context via useFormContext
}

export const AdminUserBaseFieldsForm = ({
	baseSchema,
	hiringManagerSchema,
	isHiringManagerSelected
}: AdminUserBaseFieldsFormProps): ReactNode => {
	const selectedRoles = useWatch({name: 'roles'});
	const isHiringManager = isHiringManagerSelected(selectedRoles);

	return (
		<>
			{baseSchema.map((schema) => (
				<Fragment key={schema.name}>
					<Grid.Col span={schema.columnsSpan}>
						{schema.name === 'convert_internal_candidate_label' ? (
							<Flex align="center">
								<Text>{schema.label}</Text>
							</Flex>
						) : (
							<KbInputsRenderer inputSchema={schema} />
						)}
					</Grid.Col>
					{schema.name === 'email_label' && (
						<Grid.Col span={schema.columnsSpan}>
							<Text>{schema.label}</Text>
						</Grid.Col>
					)}
					{schema.name === 'roles' &&
						isHiringManager &&
						hiringManagerSchema?.map((hmSchema) => (
							<Grid.Col
								key={hmSchema.name}
								span={hmSchema.columnsSpan}
							>
								<KbInputsRenderer inputSchema={hmSchema} />
							</Grid.Col>
						))}
				</Fragment>
			))}
		</>
	);
};
