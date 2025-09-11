import React from 'react';
import {Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

const LookupsFormModalFooter: React.FC<{
	onCloseModal?: () => void;
	onSubmitClick?: () => void;
	loading?: boolean;
	disabled?: boolean;
	submitLabel?: React.ReactNode;
	isDanger?: boolean;
}> = ({
	onCloseModal,
	onSubmitClick,
	loading,
	disabled,
	submitLabel,
	isDanger = false
}) => {
	const t = useTranslations('lookups');

	return (
		<Flex w="100%" px="lg" py="md" justify="flex-end" gap="sm" bg="gray.1">
			<KbButton
				schema={{
					variant: 'light',
					label: t('close'),
					radius: 'md',
					fullWidth: false
				}}
				onClick={onCloseModal}
			/>

			<KbButton
				schema={{
					variant: !isDanger ? 'filled' : 'danger',
					label: (submitLabel as string) ?? t('submit'),
					radius: 'md',
					fullWidth: false,
					disabled: disabled || loading,
					loading
				}}
				onClick={onSubmitClick}
			/>
		</Flex>
	);
};

export default LookupsFormModalFooter;
