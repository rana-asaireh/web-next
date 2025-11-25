'use client';

import React from 'react';
import {IModalProps, KbModal as KbModalCore} from '@bloovo/web-core/ui';
import {KbModalFooter} from './kb-modal-footer';
import {MantineSize} from '@mantine/core';

export const KbModal = (
	modalProps: Omit<IModalProps, 'allowedUserTypes'> & {
		allowedUserTypes?: IModalProps['allowedUserTypes'];
		additionalFooterChildren?: React.ReactNode;
	}
): React.ReactNode => {
	const {modalSchema, allowedUserTypes = []} = modalProps;
	const schema = {
		...modalSchema,
		footer: () => <KbModalFooter {...modalProps} />,
		size: modalSchema?.size || 'md',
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
