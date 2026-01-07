import React from 'react';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS} from '@settings/_lib/permissions/settings.face-to-face-interview.permissions';
import {Box, Flex} from '@mantine/core';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS} from '@settings/_lib/constants/api';
import {IconPlus} from '@tabler/icons-react';

export const FaceToFaceInterviewHeaderActions = ({handleCreate}: {handleCreate: () => void}): React.ReactElement => {
	const t = useTranslations('face_to_face_interview');

	return (
		<Flex
			gap="sm"
			align="flex-start"
			justify={{base: 'flex-start', lg: 'flex-end'}}
			wrap={{base: 'wrap', md: 'nowrap'}}
			mb="sm"
			w="100%"
		>
			<Box
				w={{
					base: '100%',
					sm: '50%',
					md: 166
				}}
			>
				<DropdownStatusSearch
					revalidateApiKey={FACE_TO_FACE_INTERVIEW_FIELDS_API_LINKS.GET_ALL}
					name="status"
				/>
			</Box>
			<KbProtected {...INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewCreate()}>
				<Box
					w={{
						base: '100%',
						sm: '50%',
						md: 166
					}}
				>
					<KbButton
						schema={{
							label: t('add_new_button'),
							leftSection: <IconPlus size={20} stroke={2} />,
							size: 'lg'
						}}
						onClick={handleCreate}
					/>
				</Box>
			</KbProtected>
		</Flex>
	);
};
