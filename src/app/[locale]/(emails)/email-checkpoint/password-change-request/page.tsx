'use client';

import EmailConfirmationBackground from '@emails/_lib/components/email-confirmation-background/email-confirmation-background';
import EmailCheckpointWrapper from '@emails/_lib/components/email-checkpoint/email-checkpoint-wrapper';
import {ReactNode} from 'react';

export default function EmailCheckpoint(): ReactNode {
	return (
		<EmailConfirmationBackground>
			<EmailCheckpointWrapper />
		</EmailConfirmationBackground>
	);
}
