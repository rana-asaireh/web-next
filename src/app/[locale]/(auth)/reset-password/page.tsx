'use client';

import AuthWrapper from '@auth/_lib/components/auth-wrapper/auth-wrapper';
import AuthFormsCard from '@auth/_lib/components/auth-forms-card/auth-forms-card';
import {Container, Loader, Stack, Text, Title} from '@mantine/core';
import AuthCardHeader from '@auth/_lib/components/auth-card-header/auth-card-header';
import {useTranslations} from 'next-intl';
import ChangePasswordForm from '@auth/_lib/components/forget-password/change-password-form';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useSearchParams} from 'next/navigation';
import {useChangePassword} from '@auth/_lib/hooks/use-change-password';

const Login: React.FC = () => {
	const t = useTranslations('auth');
	const searchParams = useSearchParams();
	const {
		userId = '',
		token = '',
		isFirstTime
	} = Object.fromEntries(searchParams.entries());
	const {employeeConfirmationStatus, employeeConfirmationStatusLoading} =
		useChangePassword({
			isFirstTime: !!isFirstTime,
			userId,
			token
		});

	return (
		<AuthWrapper>
			{(!isFirstTime ||
				(!!employeeConfirmationStatus &&
					!employeeConfirmationStatus?.hasPassword)) && (
				<AuthFormsCard>
					<Stack gap="lg" w={350}>
						<AuthCardHeader
							title={
								<Title order={3} c={LAYOUT_COLORS.HEADING}>
									{t('set_password')}
								</Title>
							}
							subtitle={
								<Text c={LAYOUT_COLORS.SUB_HEADING} size="lg">
									{t('create_your_new_password')}
								</Text>
							}
							gap="xs"
						/>
						<ChangePasswordForm />
					</Stack>
				</AuthFormsCard>
			)}
			{(employeeConfirmationStatusLoading ||
				employeeConfirmationStatus?.hasPassword) && (
				<Container mt={120} size="xs" p={{xs: 'xs', sm: 'xl'}}>
					<Loader
						color="var(--mantine-primary-color-filled)"
						size="lg"
					/>
				</Container>
			)}
		</AuthWrapper>
	);
};

export default Login;
