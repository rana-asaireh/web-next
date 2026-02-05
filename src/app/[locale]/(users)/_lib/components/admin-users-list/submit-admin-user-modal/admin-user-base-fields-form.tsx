import {Box, Flex, Grid, Text, useDirection} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Fragment, ReactNode} from 'react';
import {useWatch} from 'react-hook-form';
import {IAdminUserBaseFieldsFormProps} from '@users/_lib/models/admin-users-list.interface';

export const AdminUserBaseFieldsForm = ({
	baseSchema,
	hiringManagerSchema,
	isHiringManagerSelected
}: IAdminUserBaseFieldsFormProps): ReactNode => {
	const selectedRoles = useWatch({name: 'roles'});
	const isHiringManager = isHiringManagerSelected(selectedRoles);
	const {dir} = useDirection();

	return (
		<>
			{baseSchema.map((schema) => (
				<Fragment key={schema.name}>
					<Grid.Col
						span={schema.columnsSpan}
						p={schema.name === 'convert_internal_candidate' ? 0 : undefined}
					>
						{schema.name === 'convert_internal_candidate' ? (
							<Box pos="relative">
								<Flex
									justify="flex-start"
									pos="absolute"
									top={10}
									{...(dir === 'ltr' ? {right: 10} : {left: 10})}
								>
									<KbInputsRenderer inputSchema={schema} />
								</Flex>
							</Box>
						) : schema.name === 'email_label' ? (
							<Flex mt={-15} h={0}>
								<Text c="warning">{schema.label}</Text>
							</Flex>
						) : (
							<KbInputsRenderer inputSchema={schema} />
						)}
					</Grid.Col>
					{schema.name === 'roles' &&
						isHiringManager &&
						hiringManagerSchema?.map((hmSchema) => (
							<Grid.Col key={hmSchema.name} span={hmSchema.columnsSpan}>
								<KbInputsRenderer inputSchema={hmSchema} />
							</Grid.Col>
						))}
				</Fragment>
			))}
		</>
	);
};
