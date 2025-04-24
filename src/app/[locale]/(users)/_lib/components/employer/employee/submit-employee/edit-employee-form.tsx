'use client';

import {Box, Card, Divider, Flex, Stack, Text} from '@mantine/core';
import EmployeeDetailsForm from './employee-details-form';
import {FormProvider, useForm} from 'react-hook-form';
import JbBack from '@/core/ui/components/jb-back/jb-back';
import {useTranslations} from 'next-intl';
import {EMPLOYEES_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import EmployeeRolesForm from './employee-roles-form';
import {getEmployeeDetailsSchema} from '@users/_lib/utils/submit-employee-schema';
import {getEmployeeRolesSchema} from '@users/_lib/utils/submit-employee-schema';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@/core/utils/validations/schema-validations/form-schema.validation';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IJbButton} from '@/core/ui/components/jb-button/models/jb-button.interface';
import useSubmitEmployee from '@users/_lib/hooks/use-submit-employee';
import {IEmployeePayload} from '@users/_lib/models/roles-permissions.interface';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import useEmployee from '@users/_lib/hooks/use-employee';
import {useEffect} from 'react';
import PermissionsList from './permissions-list';
import {handleFormErrors} from '@/core/error/error';

const EditEmployeeForm = (): React.ReactNode => {
	const t = useTranslations('employee');
	const {employee, loading: employeeLoading} = useEmployee();
	const {submitEmployee, loading, error} = useSubmitEmployee();
	const employeeDetailsSchema = getEmployeeDetailsSchema({t});
	const employeeRolesSchema = getEmployeeRolesSchema({t});
	const submitButtonSchema: IJbButton = {
		label: t('submit'),
		variant: 'filled',
		type: 'submit',
		fullWidth: false,
		loading: loading
	};

	const submitEmployeeFormSchema = [
		...employeeDetailsSchema,
		...employeeRolesSchema
	];

	const methods = useForm<IEmployeePayload>({
		resolver: zodResolver(
			createZodSchema({
				inputSchema: submitEmployeeFormSchema
			})
		),
		defaultValues: {
			dashboard: [],
			applications: [],
			jobs: [],
			'company-profile': [],
			'candidate-search': [],
			settings: []
		}
	});

	// Helper method to initialize employee data
	const initializeEmployeeData = () => {
		const employeeData = {...employee};
		const employeePermissions = employee?.permissions as string[];

		methods.reset({
			...employeeData,
			roles: employee?.roles as string[],
			permissions: employeePermissions
		});
	};

	useEffect(() => {
		if (!employeeLoading) {
			initializeEmployeeData();
		}
	}, [employee]);

	const handleSubmit = async (data: IEmployeePayload) => {
		await submitEmployee({
			payload: {
				...data
			},
			employeeId: employee?._id,
			isEditMode: true
		});
	};

	return (
		<Stack gap="lg">
			<JbBack
				title={t('add_new_employee')}
				route={EMPLOYEES_SETTINGS_ROUTES.EMPLOYEES}
			/>
			<Card shadow="sm">
				<FormProvider {...methods}>
					<form
						onSubmit={methods.handleSubmit(
							handleSubmit,
							handleFormErrors
						)}
					>
						<Stack>
							<EmployeeDetailsForm isEmailDisabled={true} />
							<Divider />
							<EmployeeRolesForm />
							<PermissionsList />
							{error?.message && (
								<Box mt="lg">
									<JbBlockquoteMessage>
										<Text c="danger.5">
											{error?.message}
										</Text>
									</JbBlockquoteMessage>
								</Box>
							)}
							<Flex justify="flex-end">
								<JbButton schema={submitButtonSchema} />
							</Flex>
						</Stack>
					</form>
				</FormProvider>
			</Card>
		</Stack>
	);
};

export default EditEmployeeForm;
