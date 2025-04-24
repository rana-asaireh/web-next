import {ROUTES} from '@auth/_lib/constants/constants';

export const canShowLoginAndRegisterButtons = ({
	pathname
}: {
	pathname: string;
}): boolean => {
	return !pathname?.includes(ROUTES.EMPLOYER_COMPLETE_REGISTRATION);
};
