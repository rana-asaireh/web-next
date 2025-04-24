import React from 'react';
import {Center, Flex, Stack, Title, Text, Box} from '@mantine/core';
import bg from '@public/images/bg/bg-candi-search.webp';
import CandidateSearchMainBarForm from '@search/_lib/components/candidate-search/candidate-search-main-bar-form';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IconSparkles} from '@tabler/icons-react';
import classes from '@search/_lib/components/candidate-search/styles/candidate-search.module.css';

import {useTranslations} from 'next-intl';

const CandidateSearchWrapper: React.FC = () => {
	const t = useTranslations('candidate');

	return (
		<Box className={classes.wrapperRadius}>
			<Flex
				bg={`url(${bg.src})`}
				bgsz="cover"
				bgr="no-repeat"
				bgp="center"
				w="100%"
				justify="center"
				align="center"
				h="100vh"
			>
				<Center h="100vh">
					<Stack align="center" gap="0">
						<IconSparkles
							size={65}
							className="primary-color-light"
							stroke={1}
						/>
						<Title
							order={1}
							ta="center"
							w={{md: 'auto', lg: '800'}}
							mt="xl"
							px="md"
							fw={600}
						>
							{t('discover_your_dream_team_with_the_power_of_ai')}
						</Title>
						<CandidateSearchMainBarForm />
						<Text ta="center" c={LAYOUT_COLORS.SUB_HEADING} px="xl">
							{t('ai_can_analyze_vast_amounts_of_data_on_skills')}
						</Text>
					</Stack>
				</Center>
			</Flex>
		</Box>
	);
};

export default CandidateSearchWrapper;
