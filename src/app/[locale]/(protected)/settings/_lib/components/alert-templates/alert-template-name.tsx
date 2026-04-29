import {ReactNode} from 'react';
import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {IEmailTemplate} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {Box, TextProps} from '@mantine/core';

const AlertTemplateName = ({
	template,
	textSchema,
	isSelected,
	onSelect
}: {
	template: IEmailTemplate;
	textSchema?: TextProps;
	isSelected?: boolean;
	onSelect?: (template: IEmailTemplate) => void;
}): ReactNode => {
	const locale = useLocale().toUpperCase();
	const templateName = getFieldTranslation({field: template, locale});

	return (
		<Box onClick={() => onSelect?.(template)} style={{cursor: 'pointer'}}>
			<KbTruncatedText
				tooltipText={templateName}
				textSchema={{
					c: isSelected ? 'var(--mantine-color-primary-filled)' : '',
					fw: isSelected ? 500 : 400,
					...textSchema
				}}
			>
				{templateName}
			</KbTruncatedText>
		</Box>
	);
};

export default AlertTemplateName;
