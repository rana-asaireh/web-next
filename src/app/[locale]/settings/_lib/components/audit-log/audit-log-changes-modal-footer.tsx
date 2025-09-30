'use client';

import React from 'react';
import {Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

interface IAuditLogChangesModalFooterProps {
	onCloseModal: () => void;
}

const AuditLogChangesModalFooter: React.FC<
	IAuditLogChangesModalFooterProps
> = ({onCloseModal}) => {
	const t = useTranslations('audit_log');

	return (
		<Flex
			justify="flex-end"
			gap="sm"
			w="calc(100% + (2 * var(--mantine-spacing-lg)))"
			px="lg"
			py="md"
			bg="misc.1"
			mt="md"
		>
			<KbButton
				schema={{
					children: t('close'),
					variant: 'light',
					radius: 'md',
					fullWidth: false
				}}
				onClick={onCloseModal}
			/>
		</Flex>
	);
};

export default AuditLogChangesModalFooter;
