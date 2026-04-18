'use client';

import {Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {IAnalyticsModalPaginationProps} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';

const AnalyticsModalPagination = ({
	canGoPrev,
	canGoNext,
	isLoading,
	onPrev,
	onNext
}: IAnalyticsModalPaginationProps): React.ReactNode => {
	const t = useTranslations('dashboard');

	if (!canGoPrev && !canGoNext) return null;

	return (
		<Flex justify="flex-end" gap="md">
			{canGoPrev && (
				<KbButton
					schema={{variant: 'light', label: t('previous'), fullWidth: false, disabled: isLoading}}
					onClick={onPrev}
				/>
			)}
			{canGoNext && (
				<KbButton
					schema={{variant: 'filled', label: t('next'), fullWidth: false, disabled: isLoading}}
					onClick={onNext}
				/>
			)}
		</Flex>
	);
};

export default AnalyticsModalPagination;
