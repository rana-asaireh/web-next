import {ReactNode} from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {Grid, GridCol, SimpleGrid, ThemeIcon, Text} from '@mantine/core';
import {Icon, IconProps} from '@tabler/icons-react';
import * as react from 'react';
import {useTranslations} from 'next-intl';

function SocialMediaForm({
	socialMediaSchema
}: {
	socialMediaSchema: {
		icon: react.ForwardRefExoticComponent<
			IconProps & react.RefAttributes<Icon>
		>;
		field: InputSchema;
	}[];
}): ReactNode {
	const t = useTranslations('employer');

	return (
		<>
			<Text fw="bold" mb="lg" px="md">
				{t('social_media')}
			</Text>
			<SimpleGrid cols={4} my="lg" spacing="lg" px="md">
				{socialMediaSchema?.map(({field, icon: Icon}) => {
					return (
						<Grid key={field.name} gutter="sm">
							<GridCol span="content">
								<ThemeIcon variant="default" size="md">
									<Icon className="primary-color-light" />
								</ThemeIcon>
							</GridCol>
							<GridCol span="auto">
								<JbInputsRenderer
									inputSchema={field}
								></JbInputsRenderer>
							</GridCol>
						</Grid>
					);
				})}
			</SimpleGrid>
		</>
	);
}

export default SocialMediaForm;
