import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {ROUTES} from '@auth/_lib/constants/routes.constants';

export const redirectToExpiredLinkActiviationCheckpoint = ({
	router
}: {
	router: AppRouterInstance;
}): void => {
	router.push(ROUTES.EMPLOYEE_ACTIVATION_EXPIRED_LINK_CHECKPOINT);
};
