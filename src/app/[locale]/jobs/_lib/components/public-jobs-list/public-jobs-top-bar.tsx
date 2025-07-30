import {Grid, Text, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {TopSearchWrapper} from '@bloovo/web-core/ui';

const PublicJobsTopBar = (): React.ReactElement => {
	const t = useTranslations('landing-page');

	return (
		<TopSearchWrapper>
			<Grid w="100%" align="center">
				<GridCol span={{lg: 8}}>
					<Text size="lg" fw="bold" pl="sm">
						{t('all_vacancies')}
					</Text>
				</GridCol>
				<GridCol span={{lg: 4}}>
					<KbTopSearchPrimaryInput />
				</GridCol>
			</Grid>
		</TopSearchWrapper>
	);
};

export default PublicJobsTopBar;
