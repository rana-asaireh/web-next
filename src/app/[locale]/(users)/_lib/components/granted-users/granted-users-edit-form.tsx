import React from 'react';
import {FormProvider, useWatch} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Flex, Grid, Text} from '@mantine/core';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IGrantedUsersEditFormProps} from '@users/_lib/models/granted-users.interface';

const GrantedUsersEditForm = ({methods, grantedUsersSchema}: IGrantedUsersEditFormProps): React.ReactNode => {
	const notSpecified = useWatch({control: methods.control, name: 'not_specified'});

	return (
		<FormProvider {...methods}>
			<Grid gutter="sm">
				{grantedUsersSchema.map((field) => (
					<Grid.Col key={field.name} span={field.columnsSpan}>
						{field.inputType === INPUT_TYPE.TEXT ? (
							<Flex align="center">
								<Text>{field.label}</Text>
							</Flex>
						) : (
							<KbInputsRenderer
								key={field.name}
								inputSchema={{...field, disabled: !!notSpecified && field.name === 'delegation_to'}}
							/>
						)}
					</Grid.Col>
				))}
			</Grid>
		</FormProvider>
	);
};

export default GrantedUsersEditForm;
