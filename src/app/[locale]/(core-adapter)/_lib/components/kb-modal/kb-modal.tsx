'use client';

import React from 'react';
import {IModalProps, KbModal as KbModalCore} from '@bloovo/web-core/ui';
import {KbModalFooter} from './kb-modal-footer';
import {MantineSize} from '@mantine/core';
import {useTranslations} from 'next-intl';

export const KbModal = (
	modalProps: IModalProps & {additionalFooterChildren?: React.ReactNode}
): React.ReactNode => {
	const t = useTranslations('core');
	const {modalSchema} = modalProps;
	const schema = {
		...modalSchema,
		footer: () => <KbModalFooter {...modalProps} />,
		size: modalSchema?.size || 'md',
		closeLabel: modalSchema?.size || t('close'),
		submitLabel: modalSchema?.size || t('submit'),
		titleSize: 'lg' as MantineSize
	};

	return <KbModalCore {...modalProps} modalSchema={schema} />;
};
