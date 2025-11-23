'use client';

import {useTranslations} from 'next-intl';
import {Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {IAuditLogPaginationProps} from '@settings/_lib/models/audit-log.interface';

const AuditLogPagination: React.FC<IAuditLogPaginationProps> = ({
	isLoading,
	canGoNext,
	canGoPrev,
	onNext,
	onPrev
}) => {
	const t = useTranslations('audit_log');

	return (
		<Flex justify="flex-end" gap="md">
			{canGoPrev && (
				<KbButton
					schema={{
						variant: 'light',
						disabled: isLoading,
						label: t('previous'),
						fullWidth: false
					}}
					onClick={onPrev}
				/>
			)}

			{canGoNext && (
				<KbButton
					schema={{
						variant: 'filled',
						disabled: isLoading,
						label: t('next'),
						fullWidth: false
					}}
					onClick={onNext}
				/>
			)}
		</Flex>
	);
};

export default AuditLogPagination;
