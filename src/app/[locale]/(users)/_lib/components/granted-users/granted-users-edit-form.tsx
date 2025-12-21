import React from 'react';
import {FormProvider, useFormContext, useWatch} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Flex, Grid, Text} from '@mantine/core';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IGrantedUsersEditFormProps} from '@users/_lib/models/granted-users.interface';
import {useLocale, useTranslations} from 'next-intl';
import {
	getGrantedUsersDelegationFromSchema,
	getGrantedUsersDelegationToSchema
} from '@users/_lib/utils/granted-users-schema';

const GrantedFromDateInput = (): React.ReactNode => {
	const t = useTranslations();
	const locale = useLocale();
	const {control} = useFormContext();
	const delegationToDate = useWatch({control, name: 'delegation_to'});
	const delegationFromDate = useWatch({control, name: 'delegation_from'});
	const inputSchema = getGrantedUsersDelegationFromSchema({
		t,
		locale,
		delegationToDate,
		delegationFromDate
	});

	return (
		<Grid.Col span={6}>
			<KbInputsRenderer inputSchema={inputSchema} />
		</Grid.Col>
	);
};

const GrantedToDateInput = (): React.ReactNode => {
	const t = useTranslations();
	const locale = useLocale();
	const {control} = useFormContext();
	const delegationFromDate = useWatch({control, name: 'delegation_from'});
	const notSpecified = useWatch({control, name: 'not_specified'});
	const inputSchema = getGrantedUsersDelegationToSchema({
		t,
		locale,
		delegationFromDate,
		disabled: notSpecified ? true : false
	});

	return (
		<Grid.Col span={6}>
			<KbInputsRenderer inputSchema={inputSchema} />
		</Grid.Col>
	);
};

const GrantedUsersEditForm = ({methods, baseGrantedUsersEditSchema}: IGrantedUsersEditFormProps): React.ReactNode => {
	return (
		<FormProvider {...methods}>
			<Grid gutter="sm">
				{baseGrantedUsersEditSchema.map((field) => (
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
				<GrantedFromDateInput />
				<GrantedToDateInput />
			</Grid>
		</FormProvider>
	);
};

export default GrantedUsersEditForm;
