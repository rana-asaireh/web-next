'use client';

import {FormProvider, useForm} from 'react-hook-form';
import {ReactNode} from 'react';

const CandidatesSearchListFormWrapper = ({
	children
}: {
	children: ReactNode;
}): React.ReactNode => {
	const methods = useForm();

	return <FormProvider {...methods}>{children}</FormProvider>;
};

export default CandidatesSearchListFormWrapper;
