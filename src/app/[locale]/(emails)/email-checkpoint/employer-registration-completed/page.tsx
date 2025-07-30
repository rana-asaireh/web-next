'use client';

import EmailConfirmationBackground from '@emails/_lib/components/email-confirmation-background/email-confirmation-background';
import {ReactNode} from 'react';
import EmployerRegistrationCompletedWrapper from '@emails/_lib/components/email-checkpoint/employer-registration-completed-wrapper';

function EmployerRegistrationCompleted(): ReactNode {
	return (
		<EmailConfirmationBackground>
			<EmployerRegistrationCompletedWrapper></EmployerRegistrationCompletedWrapper>
		</EmailConfirmationBackground>
	);
}

export default EmployerRegistrationCompleted;
