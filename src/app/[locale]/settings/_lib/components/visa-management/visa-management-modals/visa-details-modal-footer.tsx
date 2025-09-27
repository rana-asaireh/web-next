'use client';

import {Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IVisaDetailsModalFooterProps} from '@settings/_lib/models/visa-management.interface';
import {KbButton} from '@bloovo/web-core/ui';

const VisaDetailsModalFooter = ({
	onClose
}: IVisaDetailsModalFooterProps): React.ReactNode => {
	const t = useTranslations('settings_visa_management');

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
					variant: 'light',
					label: t('close'),
					fullWidth: false
				}}
				onClick={onClose}
			/>
		</Flex>
	);
};

export default VisaDetailsModalFooter;
