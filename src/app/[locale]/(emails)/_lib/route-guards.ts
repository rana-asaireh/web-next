import {ROUTES} from '@auth/_lib/constants/constants';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {isAllowedToAccessEmployerRegistrationSuccessfullyCompleted} from '@emails/email-checkpoint/employer-registration-completed/_guards/guard';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessAdminActivateEmployerAccount} from '@emails/activate-employer/_guards/guard';

export const EMAIL_GUARD: IGuards = {
	[ROUTES.EMPLOYER_COMPLETE_REGISTRATION_CHECKPOINT]: (
		user: IUserLoginData
	) => isAllowedToAccessEmployerRegistrationSuccessfullyCompleted({user}),
	[ROUTES.ACTIVATE_EMPLOYER_ACCOUNT]: (user: IUserLoginData) =>
		isAllowedToAccessAdminActivateEmployerAccount({user})
};
