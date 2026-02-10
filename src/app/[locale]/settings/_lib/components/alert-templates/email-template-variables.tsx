'use client';

import {Flex, ScrollArea, Stack, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {KbCopy} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';

const EmailTemplateVariables = ({variables}: {variables: string[]}): ReactNode => {
	const t = useTranslations('alert_templates');

	if (!variables.length) {
		return null;
	}

	return (
		<Stack>
			<Text fz="sm">{t('template_variables_hint', {variable: '{variable}'})}</Text>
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
