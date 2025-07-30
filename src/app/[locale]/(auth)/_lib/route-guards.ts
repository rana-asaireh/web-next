import {ROUTES} from '@auth/_lib/constants/constants';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {IGuards} from './models/guard.interface';
import {isAllowedToAccessEmployerRegistration} from '@auth/employer-registration/_guards/guard';

export const AUTH_GUARD: IGuards = {
	[ROUTES.EMPLOYER_COMPLETE_REGISTRATION]: (user: IUserLoginData) =>
		isAllowedToAccessEmployerRegistration({user})
};
