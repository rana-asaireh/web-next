'use client';

import React from 'react';
import {Box, Flex, Skeleton, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';
import StagesListLoading from '@settings/_lib/components/stages-builder/stages-list/stages-list-loading';

const StageTemplateUpdateFormLoading = (): React.ReactElement => {
	const t = useTranslations('stages_builder');

	return (
		<Box>
			<Text fw="bold" mb="md">
				{t('update_template')}
			</Text>
			<KbCardFormWrapperWithTitle
				title={
					<Flex gap="lg" wrap="wrap">
						<Flex gap="xs" align="center">
							<Skeleton height={16} width={36} radius="sm" />
							<Skeleton height={16} w="35%" miw={120} radius="sm" />
						</Flex>
						<Flex gap="xs" align="center">
							<Skeleton height={16} width={36} radius="sm" />
							<Skeleton height={16} w="42%" miw={140} radius="sm" />
						</Flex>
					</Flex>
				}
			>
				<Box m="md">
					<Skeleton height={36} width={180} radius="md" />
				</Box>
			</KbCardFormWrapperWithTitle>
			<Box mt="xl">
				<Text fw="bold" mb="sm">
					{t('stages_builder_title')}
				</Text>
				<StagesListLoading />
			</Box>
		</Box>
	);
};

export default StageTemplateUpdateFormLoading;
