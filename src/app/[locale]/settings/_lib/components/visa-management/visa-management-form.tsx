import {Grid, Stack, GridCol} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getVisaManagementFormSchema} from '@settings/_lib/utils/visa-management-schema';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

const VisaManagementForm = (): React.ReactNode => {
	const t = useTranslations('visa_management');
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const visaManagementFormSchema = getVisaManagementFormSchema({t, locale});

	return (
		<Stack>
			<Grid gutter="md">
				{visaManagementFormSchema?.map(
					({component: Component, ...schema}) => (
						<GridCol
							key={schema.name}
							span={schema.columnsSpan}
							px="sm"
						>
							{Component ? (
								<Component schema={schema}></Component>
							) : (
								<KbInputsRenderer inputSchema={schema} />
							)}
						</GridCol>
					)
				)}
			</Grid>
		</Stack>
	);
};

export default VisaManagementForm;
