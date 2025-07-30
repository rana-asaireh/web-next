'use client';

import EmailConfirmationBackground from '@emails/_lib/components/email-confirmation-background/email-confirmation-background';
import {ReactNode} from 'react';
import JobseekerRegistrationCompleted from '@emails/_lib/components/email-checkpoint/jobseeker-registration-completed';

export default function JobSeekerSignupCompleted(): ReactNode {
	return (
		<EmailConfirmationBackground>
			<JobseekerRegistrationCompleted></JobseekerRegistrationCompleted>
		</EmailConfirmationBackground>
	);
}
