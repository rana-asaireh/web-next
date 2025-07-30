import {use} from 'react';
import ErrorsWrapperBackground from '@errors/_lib/components/errors-wrapper-background/errors-wrapper-background';
import ActivateEmployerWrapper from '@emails/_lib/components/activate-employer/activate-employer-wrapper';
import {redirect} from 'next/navigation';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/constant';

const ActivateEmployerPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const employerId = searchParams?.employerId as string;

	if (!employerId) {
		return redirect(PUBLIC_ROUTES.NOT_FOUND);
	}

	return (
		<ErrorsWrapperBackground>
			<ActivateEmployerWrapper employerId={employerId} />
		</ErrorsWrapperBackground>
	);
};

export default ActivateEmployerPage;
