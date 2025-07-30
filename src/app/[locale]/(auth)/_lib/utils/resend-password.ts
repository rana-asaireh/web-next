import {API_LINKS} from '@auth/_lib/constants/apis';
import {kbFetch} from '@bloovo/web-core/utils';

// resend password for uploaded user by cv on specific job
export async function resendPassword({
	payload
}: {
	payload: {
		jobPost: string;
		jobseeker: string;
	};
}): Promise<void> {
	return await kbFetch(API_LINKS.RESEND_PASSWORD, {
		method: 'POST',
		payload
	});
}
