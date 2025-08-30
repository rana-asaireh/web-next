import React, {ReactNode} from 'react';
import {Flex} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

const LookupsFormModalFooter = ({
	onClose,
	onSubmit,
	loading,
	disabled,
	submitLabel,
	isDanger = false
}: {
	onClose: () => void;
	onSubmit: () => void;
	loading?: boolean;
	disabled?: boolean;
	submitLabel?: string;
	isDanger?: boolean;
}): ReactNode => {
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
				onClick={onClose}
			/>

			<KbButton
				schema={{
					variant: !isDanger ? 'filled' : 'danger',
					label: submitLabel || t('submit'),
					radius: 'md',
					fullWidth: false,
					disabled: disabled || loading,
					loading
				}}
				onClick={onSubmit}
			/>
		</Flex>
	);
};

export default LookupsFormModalFooter;
