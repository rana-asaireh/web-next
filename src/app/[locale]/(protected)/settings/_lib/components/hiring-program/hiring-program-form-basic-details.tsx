import React from 'react';
import {Grid, GridCol} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {getHiringProgramBasicInfoSchema} from '@settings/_lib/utils/hiring-programs/hiring-program.schema';
import {useLocale, useTranslations} from 'next-intl';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const HiringProgramFormBasicDetails = (): React.ReactElement => {
	const {settings} = useWebsiteSettings();
	const t = useTranslations('hiring_program');
	const locale = useLocale();
	const isStageTemplateEnabled = !!settings?.stage_templates_enabled;

	const inputSchema = getHiringProgramBasicInfoSchema({
		t,
		locale,
		isStageTemplateEnabled
	});

	return (
		<Grid gutter="md">
			{inputSchema.map((schema: InputSchema) => (
				<GridCol key={schema.name} span={schema.columnsSpan} px="sm">
					<KbInputsRenderer inputSchema={schema} />
				</GridCol>
			))}
		</Grid>
	);
};

export default HiringProgramFormBasicDetails;
