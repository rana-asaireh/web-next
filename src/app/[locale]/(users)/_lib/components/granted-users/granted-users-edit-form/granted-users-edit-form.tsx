'use client';

import React from 'react';
import {FormProvider} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Flex, Grid, GridCol, Text} from '@mantine/core';
import {IAdminUserData} from '../../../models/user-data.interface';
import {GrantedUsersEditFormSkeleton} from './granted-users-edit-form-skeleton';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {useEditGrantedUsers} from '../../../hooks/granted-users/use-edit-granted-users';

interface IGrantedUsersEditFormProps {
	user: IAdminUserData;
}

const GrantedUsersEditForm = ({
	user
}: IGrantedUsersEditFormProps): React.ReactNode => {
	const {grantedUsersEditSchema, methods, isFormDataReady} =
		useEditGrantedUsers({user});

	if (!isFormDataReady) {
		return <GrantedUsersEditFormSkeleton />;
	}

	return (
		<FormProvider {...methods}>
			<Grid gutter="sm" w="100%">
				{grantedUsersEditSchema.map((field) => (
					<GridCol key={field.name} span={field.columnsSpan || 12}>
						{field.inputType === INPUT_TYPE.TEXT ? (
							<GridCol span={field.columnsSpan} p="0">
								<Flex align="center" p="0">
									<Text p="0">{field.label}</Text>
								</Flex>
							</GridCol>
						) : (
							<KbInputsRenderer inputSchema={field} />
						)}
					</GridCol>
				))}
			</Grid>
		</FormProvider>
	);
};

export default GrantedUsersEditForm;
