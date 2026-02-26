'use client';

import React from 'react';
import {Flex, Text} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IconLinkPlus, IconLinkMinus, IconLink} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import UnlinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/unlink-candidate-with-company-modal';
import {useDisclosure} from '@mantine/hooks';
import LinkCandidateWithCompany from '@graduates/_lib/components/graduate-search-list/link-candidate-with-company-modal';

const GraduateCardActions = (): React.ReactNode => {
	const t = useTranslations('graduate_search');
	const [isOpenedUnlinkCandidateModal, {open: openUnlinkCandidateModal, close: closeUnlinkCandidateModal}] =
		useDisclosure(false);
	const [isOpenedLinkCandidateModal, {open: openLinkCandidateModal, close: closeLinkCandidateModal}] =
		useDisclosure(false);

	return (
		<Flex justify="flex-end" w="100%" gap="sm">
			<Flex align="center" gap="xs" py="xs" px="sm" bg="primary.3" c="primary" bdrs="sm" w="fit-content">
				<IconLink size={18} stroke={2} />
				{/*TODO: Update when integration with BE */}
				<Text>{t('link_to', {name: 'ABC Enterprise'})}</Text>
			</Flex>
			<KbCardActionButton
				color="primary"
				icon={IconLinkMinus}
				onClick={openUnlinkCandidateModal}
				tooltipTitle={t('unlink_candidate_with_company')}
			/>
			<KbCardActionButton
				color="primary"
				icon={IconLinkPlus}
				onClick={openLinkCandidateModal}
				tooltipTitle={t('link_candidate_with_company')}
			/>
			<UnlinkCandidateWithCompany
				isModalOpen={isOpenedUnlinkCandidateModal}
				handleModalClose={closeUnlinkCandidateModal}
			/>
			<LinkCandidateWithCompany
				isModalOpen={isOpenedLinkCandidateModal}
				handleModalClose={closeLinkCandidateModal}
			/>
		</Flex>
	);
};

export default GraduateCardActions;
