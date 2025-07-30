'use client';

import {Box, Card, Divider, Flex, Stack, Text} from '@mantine/core';
import EmployeeDetailsForm from './employee-details-form';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {EMPLOYEES_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import EmployeeRolesForm from './employee-roles-form';
import {getEmployeeDetailsSchema} from '@users/_lib/utils/submit-employee-schema';
import {getEmployeeRolesSchema} from '@users/_lib/utils/submit-employee-schema';
import useSubmitEmployee from '@users/_lib/hooks/use-submit-employee';
import {IEmployeePayload} from '@users/_lib/models/roles-permissions.interface';
import useEmployee from '@users/_lib/hooks/use-employee';
import {useEffect} from 'react';
import PermissionsList from './permissions-list';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';
import {handleFormErrors} from '@bloovo/web-core/error';
import {IKbButton, KbBlockquoteMessage, KbButton} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const EditEmployeeForm = (): React.ReactNode => {
	const t = useTranslations('employee');
	const {employee, loading: employeeLoading} = useEmployee();
	const {submitEmployee, loading, error} = useSubmitEmployee();
	const employeeDetailsSchema = getEmployeeDetailsSchema({t});
	const employeeRolesSchema = getEmployeeRolesSchema({t});
	const submitButtonSchema: IKbButton = {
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

	const methods = useZodForm<IEmployeePayload>({
		inputSchema: submitEmployeeFormSchema,
		defaultValues: {
			dashboard: [],
			applications: [],
			jobs: [],
			'company-profile': [],
			'candidate-search': [],
			settings: [],
			roles: [], // Add roles to defaultValues
			permissions: [] // Optionally add permissions if used in reset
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
			<KbBack
				title={t('edit_employee')}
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
									<KbBlockquoteMessage>
										<Text c="danger.5">
											{error?.message}
										</Text>
									</KbBlockquoteMessage>
								</Box>
							)}
							<Flex justify="flex-end">
								<KbButton schema={submitButtonSchema} />
							</Flex>
						</Stack>
					</form>
				</FormProvider>
			</Card>
		</Stack>
	);
};

export default EditEmployeeForm;
