'use client';

import React from 'react';
import {IModalProps, KbModal as KbModalCore, Size} from '@bloovo/web-core/ui';
import {KbModalFooter} from './kb-modal-footer';

export const KbModal = (
	modalProps: IModalProps & {additionalFooterChildren?: React.ReactNode}
): React.ReactNode => {
	const {modalSchema} = modalProps;
	const schema = {
		size: 'md' as Size,
		...modalSchema,
		footer: () => <KbModalFooter {...modalProps} />
	};

	return <KbModalCore {...modalProps} modalSchema={schema} />;
};
