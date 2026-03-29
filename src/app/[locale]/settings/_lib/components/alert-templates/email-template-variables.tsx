'use client';

import {Flex, ScrollArea, Stack, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {KbCopy} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {AlertTemplatesTabValues} from '@settings/_lib/models/alert-templates/alert-templates.type';

const EmailTemplateVariables = ({
	variables,
	alertType
}: {
	variables: string[];
	alertType: AlertTemplatesTabValues;
}): ReactNode => {
	const t = useTranslations('alert_templates');
	const hintKey = `template_variables_hint_${alertType.replace('-', '_')}`;

	if (!variables.length) {
		return null;
	}

	return (
		<Stack>
			<Text fz="sm">{t(hintKey)}</Text>
			<ScrollArea.Autosize mah={200} type="auto" scrollbarSize={7}>
				<Flex direction="row" wrap="wrap" gap="sm">
					{variables.map((variable) => (
						<KbCopy
							key={variable}
							variable={variable}
							align="center"
							size="md"
							radius={4}
							mih={10}
							bg={'var(--mantine-border-light)'}
							c="misc.4"
							style={{direction: 'ltr'}}
						/>
					))}
				</Flex>
			</ScrollArea.Autosize>
		</Stack>
	);
};

export default EmailTemplateVariables;
