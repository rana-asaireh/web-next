import React from 'react';
import {FormProvider} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Flex, Grid, Text} from '@mantine/core';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IGrantedUsersEditFormProps} from '@users/_lib/models/granted-users.interface';

const GrantedUsersEditForm = ({methods, grantedUsersFinalEditSchema}: IGrantedUsersEditFormProps): React.ReactNode => {
	return (
		<FormProvider {...methods}>
			<Grid gutter="sm">
				{grantedUsersFinalEditSchema.map((field) => (
					<Grid.Col key={field.name} span={field.columnsSpan}>
						{field.inputType === INPUT_TYPE.TEXT ? (
							<Flex align="center">
								<Text>{field.label}</Text>
							</Flex>
						) : (
							<KbInputsRenderer inputSchema={field} />
						)}
					</Grid.Col>
				))}
			</Grid>
		</FormProvider>
	);
};

export default GrantedUsersEditForm;
