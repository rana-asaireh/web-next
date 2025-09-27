import {Grid, Stack, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getVisaManagementFormSchema} from '@settings/_lib/utils/visa-management-schema';

const VisaManagementForm = (): React.ReactNode => {
	const t = useTranslations('settings_visa_management');

	const visaManagementFormSchema = getVisaManagementFormSchema({t});

	return (
		<Stack>
			<Grid gutter="lg">
				{visaManagementFormSchema?.map(
					({component: Component, ...schema}) => (
						<GridCol key={schema.name} span={schema.columnsSpan}>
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
