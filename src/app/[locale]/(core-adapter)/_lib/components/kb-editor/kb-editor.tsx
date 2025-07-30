'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import {IKbEditor} from '@bloovo/web-core/editor';

const KbEditorCore = dynamic(
	() =>
		import('@bloovo/web-core/editor').then((mod) => ({
			default: mod.KbEditor
		})),
	{
		ssr: false
	}
);

export const KbEditor = (props: {
	value: string;
	schema: IKbEditor;
	onChange?: React.Dispatch<React.SetStateAction<{value: string}>>;
}): React.ReactElement => {
	return <KbEditorCore {...props} />;
};
