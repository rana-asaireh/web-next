import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, SimpleGrid, Text} from '@mantine/core';
import {ISharedJob} from '@agency/_lib/models/agency-shared-jobs.interface';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';

export const SharedJobsCard = ({sharedJob}: {sharedJob: ISharedJob}): React.ReactElement => {
	const {job_post, created_at, cvs_uploaded} = sharedJob || {};
	const {job_post_number, basic_details, extra_details} = job_post || {};
	const {number_of_vacancies, org_structure, title} = basic_details || {};
	const {job_city, job_country} = extra_details || {};
	const tCore = useTranslations('core');
	const t = useTranslations('agency');
	const locale = useLocale();
	const cityName = getFieldTranslation({field: job_city?.[0], locale, translationKey: 'job_post'});
	const countryName = getFieldTranslation({field: job_country, locale, translationKey: 'job_post'});

	return (
		<KbListPrimaryCard>
			<SimpleGrid cols={{base: 1, md: 2}}>
				<Flex direction="column">
					<Text
						p="xs"
						px="sm"
						bd="1px solid misc.8 "
						w="fit-content"
						mb="sm"
						c="misc.4"
						bg="misc.0"
						fz="sm"
						style={{borderRadius: 4, display: 'inline-block'}}
					>
						#{job_post_number}
					</Text>
					<KbTruncatedText
						tooltipText={title}
						textSchema={{
							fw: 500,
							size: '15px',
							tt: 'capitalize'
						}}
					>
						{title}
					</KbTruncatedText>
					<KbTruncatedText
						tooltipText={org_structure?.name}
						textSchema={{
							tt: 'capitalize',
							fw: 'normal',
							size: '14px'
						}}
					>
						{org_structure?.name}
					</KbTruncatedText>
					<Text size="sm" c={LAYOUT_COLORS.BLACK} tt="capitalize">
						{tCore('location_text', {countryName, cityName})}
					</Text>
					<Text
						fz="14px"
						fw="normal"
					>{`${t('assigned_on')} ${formatDate({dateString: created_at, locale})}`}</Text>
				</Flex>
				<Flex gap="md" h={'100%'} w={'100%'} direction={{base: 'column', md: 'row'}}>
					<Flex
						align="center"
						justify="center"
						direction="column"
						bg="primary.1"
						p="1rem"
						px="lg"
						bdrs="lg"
						w="100%"
						h={'100%'}
					>
						<Text fz="20px" fw="bold">
							{cvs_uploaded}
						</Text>
						<Text fz={'12px'} c={LAYOUT_COLORS.HEADING} ta="center">
							{t('no_of_uploaded_cvs')}
						</Text>
					</Flex>

					<Flex
						align="center"
						justify="center"
						direction="column"
						bg="primary.1"
						p="1rem"
						px="lg"
						bdrs="lg"
						w="100%"
						h={'100%'}
					>
						<Text fz="20px" fw="bold">
							{number_of_vacancies}
						</Text>
						<Text fz="12px" c={LAYOUT_COLORS.HEADING} ta="center">
							{t('number_of_vacancies')}
						</Text>
					</Flex>
				</Flex>
			</SimpleGrid>
		</KbListPrimaryCard>
	);
};
