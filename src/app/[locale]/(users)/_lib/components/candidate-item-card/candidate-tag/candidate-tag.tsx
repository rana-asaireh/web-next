'use client';

import {Flex, Text, Box} from '@mantine/core';
import {IconArrowDown, IconArrowUp} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {UploadedBy} from '@graduates/_lib/models/graduate-search-list.interface';
import {getCandidateSourceLabel} from '@search/utils/user-tag';

const CandidateTag = ({
	isInternal,
	uploadedBy,
	completed
}: {
	completed?: boolean;
	isInternal?: boolean;
	uploadedBy?: UploadedBy;
}): ReactNode => {
	const t = useTranslations('candidate_item');
	const sourceLabel = getCandidateSourceLabel({uploadedBy, t});

	return (
		<>
			{uploadedBy && (
				<Flex
					align="flex-start"
					gap="xs"
					py="xs"
					ps="xs"
					pe="sm"
					bg="primary.3"
					c="primary"
					bdrs="sm"
					w="fit-content"
				>
					{isInternal ? <IconArrowDown size={16} stroke={2} /> : <IconArrowUp size={16} stroke={2} />}
					<Text size="sm">
						{t(`${isInternal ? 'internal' : 'external'}`)} - {sourceLabel}
					</Text>
				</Flex>
			)}
			{!completed && (
				<Box py="xs" px="sm" bg="red.0" c="danger" bdrs="sm" w="fit-content">
					<Text size="sm">{t('incomplete_profile')}</Text>
				</Box>
			)}
		</>
	);
};
export default CandidateTag;
