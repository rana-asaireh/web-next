'use client';

import React from 'react';
import {IModalProps, KbModal as KbKbModalCore} from '@bloovo/web-core/ui';
import {KbModalFooter} from './kb-modal-footer';

export const KbModal = (
	modalProps: IModalProps & {additionalFooterChildren?: React.ReactNode}
): React.ReactNode => {
	const {modalSchema} = modalProps;
	const schema = {
		...modalSchema,
		footer: (<KbModalFooter {...modalProps} />) as React.ReactNode
	};

	return <KbKbModalCore {...modalProps} modalSchema={schema} />;
};
