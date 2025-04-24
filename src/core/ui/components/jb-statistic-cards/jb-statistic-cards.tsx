import {Box, Flex} from '@mantine/core';
import React from 'react';
import JbStatisticCard from '@core/ui/components/jb-statistic-card/jb-statistic-card';
import {formatNumber} from '@core/utils/general';
import {IconSizeValues} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IJbStatisticCards} from '@core/ui/components/models/static-card.interface';

const JbStatisticCards = ({
	statisticData,
	isLoading
}: IJbStatisticCards): React.ReactNode => {
	const t = useTranslations('core');

	return (
		<Flex gap="md" direction={{base: 'column', sm: 'row'}}>
			{statisticData.map(({value, icon, label, color}) => {
				return (
					<Box w="100%" key={label}>
						<JbStatisticCard
							value={formatNumber({value})}
							label={t(label)}
							isLoading={isLoading}
							bgInfoCard="white"
							RightIcon={icon}
							cardThemeColor={color}
							iconSize={IconSizeValues.MD}
							elementsAlign="baseline"
						></JbStatisticCard>
					</Box>
				);
			})}
		</Flex>
	);
};

export default JbStatisticCards;
