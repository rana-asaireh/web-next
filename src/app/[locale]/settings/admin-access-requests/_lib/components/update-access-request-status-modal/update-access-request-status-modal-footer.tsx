import {KbButton} from '@bloovo/web-core/ui';
import {Flex} from '@mantine/core';
import React from 'react';
import {useTranslations} from 'next-intl';

export const UpdateAccessRequestStatusModalFooter = ({
	onClose,
	loading,
	isRejected,
	handleSubmit
}: {
	onClose: () => void;
	loading: boolean;
	isRejected: boolean;
	handleSubmit: () => void;
}): React.JSX.Element => {
	const t = useTranslations('access_requests');

	return (
		<Flex
			justify="flex-end"
			display={'flex'}
			content={'end'}
			w={'100%'}
			gap={'sm'}
		>
			<KbButton
				onClick={onClose}
				schema={{
					variant: 'default',
					label: t('no'),
					size: 'md',
					fullWidth: false
				}}
			/>
			<KbButton
				schema={{
					loading: loading,
					disabled: loading,
					label: t('yes'),
					size: 'md',
					fullWidth: false,
					variant: isRejected ? 'danger' : 'filled',
					type: 'submit'
				}}
				onClick={handleSubmit}
			/>
		</Flex>
	);
};
