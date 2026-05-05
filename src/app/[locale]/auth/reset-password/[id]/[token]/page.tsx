import React from 'react';
import ResetPasswordForm from '@auth/_lib/components/reset-password/reset-password-form';

const ResetPasswordPage: React.FC<{
	params?: Promise<{id?: string; token?: string}>;
	searchParams?: Promise<{id?: string; token?: string; with_logout?: string}>;
}> = async ({params, searchParams}) => {
	const routeParams = params ? await params : {};
	const queryParams = searchParams ? await searchParams : {};
	const id = routeParams?.id || queryParams?.id || '';
	const token = routeParams?.token || queryParams?.token || '';
	const withLogout = !!queryParams?.with_logout;

	return <ResetPasswordForm id={id} token={token} withLogout={withLogout} />;
};

export default ResetPasswordPage;
