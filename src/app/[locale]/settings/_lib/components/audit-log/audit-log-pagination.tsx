'use client';

import {useTranslations} from 'next-intl';
import {Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';

interface IAuditLogPaginationProps {
	isLoading: boolean;
	canGoNext: boolean;
	canGoPrev: boolean;
	onNext: () => void;
	onPrev: () => void;
}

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
			<KbButton
				schema={{
					variant: 'light',
					disabled: !canGoPrev || isLoading,
					label: t('previous'),
					fullWidth: false
				}}
				onClick={onPrev}
			/>

			<KbButton
				schema={{
					variant: 'filled',
					disabled: !canGoNext || isLoading,
					label: t('next'),
					fullWidth: false
				}}
				onClick={onNext}
			/>
		</Flex>
	);
};

export default AuditLogPagination;
