'use client';

import React from 'react';
import {ActionIcon} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {IconEye} from '@tabler/icons-react';
import {IEmailLog} from '@system-admin/_lib/models/email-log.interface';
import {EmailLogDetailsModal} from '@system-admin/_lib/components/email-log/email-log-details-modal';

export const EmailLogTemplateModalAction = ({emailLog}: {emailLog: IEmailLog}): React.ReactElement => {
	const [isEmailModalOpened, {open: openEmailModal, close: closeEmailModal}] = useDisclosure(false);

	return (
		<>
			<ActionIcon variant="filled" color="primary" size="md" radius="xs" onClick={openEmailModal}>
				<IconEye color="var(--mantine-color-white)" />
			</ActionIcon>
			<EmailLogDetailsModal
				opened={isEmailModalOpened}
				onClose={closeEmailModal}
				subject={emailLog.subject}
				templateHtml={emailLog.template}
			/>
		</>
	);
};
