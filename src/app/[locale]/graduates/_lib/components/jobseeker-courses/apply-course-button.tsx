'use client';

import {ReactNode} from 'react';
import {KbButton, IKbModalSchema} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import useApplyToCourse from '@graduates/_lib/hooks/courses/use-apply-to-course';
import {Box, Text} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {IconCheck} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ICourse} from '@graduates/_lib/models/courses.interface';

const ApplyCourseButton = ({course}: {course?: ICourse}): ReactNode => {
	const t = useTranslations('courses');
	const {_id = '', applied = false} = course || {};
	const {applyToCourse, isApplying} = useApplyToCourse();
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<Box>
			<KbButton
				schema={{
					label: applied ? t('applied') : t('apply'),
					leftSection: applied ? <IconCheck size={18} /> : undefined,
					fullWidth: false,
					loading: isApplying,
					disabled: applied || isApplying
				}}
				onClick={open}
			/>
			<KbModal
				opened={opened}
				setOpened={close}
				onSubmitClick={() => {
					applyToCourse(_id);
					close();
				}}
				modalSchema={
					{
						title: t('apply_confirm_title'),
						submitLabel: t('confirm'),
						closeLabel: t('cancel')
					} as IKbModalSchema
				}
			>
				<Text>{t('apply_confirm_message')}</Text>
			</KbModal>
		</Box>
	);
};

export default ApplyCourseButton;
