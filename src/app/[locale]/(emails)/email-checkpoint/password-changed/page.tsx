'use client';

import EmailConfirmationBackground from '@emails/_lib/components/email-confirmation-background/email-confirmation-background';
import PasswordChangedWrapper from '@emails/_lib/components/email-checkpoint/password-changed-wrapper';
import {ReactNode} from 'react';

export default function PasswordChanged(): ReactNode {
	return (
		<EmailConfirmationBackground>
			<PasswordChangedWrapper />
		</EmailConfirmationBackground>
	);
}
