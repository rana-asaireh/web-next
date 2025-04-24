'use client';

import {ReactNode} from 'react';
import {FormProvider, useForm} from 'react-hook-form';

const JobsListWrapper = ({
	children
}: {
	children: ReactNode;
}): React.ReactNode => {
	const methods = useForm();

	return <FormProvider {...methods}>{children}</FormProvider>;
};

export default JobsListWrapper;
