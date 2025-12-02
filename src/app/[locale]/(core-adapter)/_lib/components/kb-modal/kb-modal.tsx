'use client';

import React from 'react';
import {IModalProps, KbModal as KbModalCore} from '@bloovo/web-core/ui';
import {KbModalFooter} from './kb-modal-footer';
import {MantineSize} from '@mantine/core';
import {useTranslations} from 'next-intl';

export const KbModal = (
	modalProps: Omit<IModalProps, 'allowedUserTypes'> & {
		allowedUserTypes?: IModalProps['allowedUserTypes'];
		additionalFooterChildren?: React.ReactNode;
	}
): React.ReactNode => {
	const t = useTranslations('core');
	const {modalSchema, allowedUserTypes = []} = modalProps;
	const schema = {
		...modalSchema,
		footer: () => <KbModalFooter {...modalProps} />,
		size: modalSchema?.size || 'md',
		closeLabel: modalSchema?.closeLabel || t('close'),
		submitLabel: modalSchema?.submitLabel || t('submit'),
		titleSize: 'lg' as MantineSize
	};

	return (
		<KbModalCore
			{...modalProps}
			allowedUserTypes={allowedUserTypes}
			modalSchema={schema}
		/>
	);
};
