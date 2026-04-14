'use client';

import React from 'react';
import {Grid, GridCol, SimpleGrid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {ILogoAndThemeFormProps} from '@settings/_lib/models/branding-theme.interface';
import {THEME_COLOR_SETTINGS} from '@settings/_lib/constants/theme-settings';
import BrandingThemeColorBox from './branding-theme-color-box';
import {useTranslations} from 'next-intl';

const LogoAndThemeForm: React.FC<ILogoAndThemeFormProps> = ({
	inputSchema,
	isDefaultLanguage = false,
	onFileUploadStart,
	onFileUploadEnd
}) => {
	const t = useTranslations();

	return (
		<Grid gutter="lg">
			{inputSchema.map((schema) => (
				<GridCol span={schema.columnsSpan} key={schema.name} h="250px">
					<KbInputsRenderer
						inputSchema={schema}
						onFileUploadStart={onFileUploadStart}
						onFileUploadEnd={onFileUploadEnd}
					/>
				</GridCol>
			))}

			{isDefaultLanguage && (
				<GridCol span={12}>
					<SimpleGrid spacing="lg" cols={{lg: 2}}>
						{THEME_COLOR_SETTINGS.map(({name, titleKey, descriptionKey}) => (
							<BrandingThemeColorBox
								key={name}
								title={t(titleKey)}
								description={t(descriptionKey)}
								name={name}
							/>
						))}
					</SimpleGrid>
				</GridCol>
			)}
		</Grid>
	);
};

export default LogoAndThemeForm;
