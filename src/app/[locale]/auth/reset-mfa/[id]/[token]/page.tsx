import React from 'react';
import ResetMfaForm from '@auth/_lib/components/reset-mfa/reset-mfa-form';

const ResetMfaPage: React.FC<{
	params?: Promise<{id?: string; token?: string}>;
	searchParams?: Promise<{id?: string; token?: string}>;
}> = async ({params, searchParams}) => {
	const routeParams = params ? await params : {};
	const queryParams = searchParams ? await searchParams : {};
	const id = routeParams?.id || queryParams?.id || '';
	const token = routeParams?.token || queryParams?.token || '';

	return <ResetMfaForm id={id} token={token} />;
};

export default ResetMfaPage;
