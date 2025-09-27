// import React from 'react';
// import {Flex} from '@mantine/core';
// import {useTranslations} from 'next-intl';
// import {KbButton} from '@bloovo/web-core/ui';
// import {DictionaryModalFooterProps} from '../models/dictionary.interface';

// const DictionaryModalFooter: React.FC<DictionaryModalFooterProps> = ({
// 	onClose,
// 	onSubmit,
// 	submitDisabled = false,
// 	submitLoading = false
// }) => {
// 	const t = useTranslations('settings_dictionary');

// 	return (
// 		<Flex gap="sm" justify="flex-end">
// 			<KbButton
// 				schema={{
// 					label: t('cancel'),
// 					variant: 'linkOutline',
// 					fullWidth: false
// 				}}
// 				onClick={onClose}
// 			/>
// 			<KbButton
// 				schema={{
// 					label: t('submit'),
// 					variant: 'filled',
// 					fullWidth: false,
// 					disabled: submitDisabled,
// 					loading: submitLoading
// 				}}
// 				onClick={onSubmit}
// 			/>
// 		</Flex>
// 	);
// };

// export default DictionaryModalFooter;
