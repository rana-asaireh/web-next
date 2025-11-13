'use client';

import React from 'react';
import {IModalProps, KbModal as KbModalCore} from '@bloovo/web-core/ui';
import {KbModalFooter} from './kb-modal-footer';

export const KbModal = (
	modalProps: IModalProps & {
		additionalFooterChildren?: React.ReactNode;
		isSubmitButtonDisabled?: boolean;
	}
): React.ReactNode => {
	const {modalSchema} = modalProps;
	const schema = {
		...modalSchema,
		footer: () => <KbModalFooter {...modalProps} />,
		size: modalSchema?.size || 'md'
	};

	return <KbModalCore {...modalProps} modalSchema={schema} />;
};
