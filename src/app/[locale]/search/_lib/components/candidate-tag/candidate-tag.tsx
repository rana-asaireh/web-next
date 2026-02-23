'use client';

import {Flex, Text, Box} from '@mantine/core';
import {IconArrowDown, IconArrowUp} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import {IGraduateCandidate} from '@graduates/_lib/models/graduate-search-list.interface';
import {getCandidateSourceLabel} from '@search/utils/user-tag';

const CandidateTag = ({candidate}: {candidate?: IGraduateCandidate}): ReactNode => {
	const t = useTranslations('user_tag');
	const {is_internal: isInternal, uploaded_by: uploadedBy, completed} = candidate || {};
	const sourceLabel = getCandidateSourceLabel({candidate: candidate, t});

	return (
		<>
			{uploadedBy && (
				<Flex
					align="center"
					gap="xs"
					py="xs"
					ps="xs"
					pe="sm"
					bg="primary.3"
					c="primary"
					bdrs="sm"
					w="fit-content"
				>
					{isInternal ? <IconArrowDown size={18} stroke={2} /> : <IconArrowUp stroke={2} />}

					<Text size="xs">
						{t(`${isInternal ? 'internal' : 'external'}`)} - {sourceLabel}
					</Text>
				</Flex>
			)}
			{!completed && (
				<Box py="xs" px="sm" bg="red.0" c="danger" bdrs="sm" w="fit-content">
					<Text size="xs">{t('incomplete_profile')}</Text>
				</Box>
			)}
		</>
	);
};
export default CandidateTag;
