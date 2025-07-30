'use client';

import EmailConfirmationBackground from '@emails/_lib/components/email-confirmation-background/email-confirmation-background';
import {ReactNode} from 'react';
import EmailCheckPointSignup from '@emails/_lib/components/email-checkpoint/email-checkpoint-signup';

export default function PasswordChanged(): ReactNode {
	return (
		<EmailConfirmationBackground>
			<EmailCheckPointSignup />
		</EmailConfirmationBackground>
	);
}
