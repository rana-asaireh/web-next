'use client';

import 'tinymce/tinymce';
import 'tinymce/models/dom/model';
import 'tinymce/themes/silver';
import 'tinymce/icons/default';
import 'tinymce/skins/ui/oxide/skin';
import 'tinymce/plugins/directionality';
// import 'tinymce/plugins/image'; no need for images for now
import 'tinymce/plugins/lists';
import 'tinymce/plugins/table';
import 'tinymce/plugins/link';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/wordcount';
import 'tinymce/skins/content/default/content';
import 'tinymce/skins/ui/oxide/content';
import './languages/ar_SA.js';
import React, {ReactNode} from 'react';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import classes from '@core/ui/theme/mantine.module.css';
import {isRequiredField} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {Editor} from '@tinymce/tinymce-react';
import {getInit} from '@core/ui/components/jb-inputs/jb-editor/utils/jb-editor-toolbar';
import {IJbEditor} from '@core/ui/components/jb-inputs/jb-editor/models/jb-editor.interface';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@core/models/core.type';

function JbEditorComponent({
	value,
	schema,
	onChange
}: {
	value: string;
	schema: IJbEditor;
	onChange?: React.Dispatch<React.SetStateAction<{value: string}>>;
}): ReactNode {
	const locale = useLocale().toUpperCase() as LANGUAGES;
	const {error, disabled} = schema;
	const init = getInit({locale, disabled});
	const handleOnChange = (data: string) => {
		if (onChange) {
			onChange({value: data});
		}
	};

	const isRequired = isRequiredField({validations: schema.validations});

	return (
		<>
			{schema.label && (
				<Text className={classes.label}>
					{schema.label}
					{isRequired && (
						<Text c="var(--mantine-color-error)" span ms="xs">
							*
						</Text>
					)}
				</Text>
			)}

			<Editor
				key={`editor-${disabled}`}
				licenseKey="gpl"
				value={value}
				init={init}
				onEditorChange={handleOnChange}
			/>
			<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error}</Text>
		</>
	);
}

export default JbEditorComponent;
