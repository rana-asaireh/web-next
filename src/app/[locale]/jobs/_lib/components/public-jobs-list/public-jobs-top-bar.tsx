import {Grid, Text, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import TopSearchWrapper from '@/core/ui/components/jb-top-shared-bar/top-search-wrapper';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';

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
					<TopSearchPrimaryInput />
				</GridCol>
			</Grid>
		</TopSearchWrapper>
	);
};

export default PublicJobsTopBar;
