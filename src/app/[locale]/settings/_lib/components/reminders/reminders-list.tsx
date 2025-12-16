import {SimpleGrid} from '@mantine/core';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {useReminders} from '@settings/_lib/hooks/reminders/use-reminders';
import {IconBell} from '@tabler/icons-react';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {IReminder} from '@settings/_lib/models/reminders.interface';
import {RemindersHeaderActions} from '@settings/_lib/components/reminders/reminders-header-actions';
import {ReminderFormModal} from '@settings/_lib/components/reminders/reminder-form-modal';
import {TranslationDetails} from '@bloovo/web-core/ui';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {REMINDERS_API_LINKS} from '@settings/_lib/constants/api';

export const RemindersList = (): React.ReactElement => {
	const t = useTranslations('reminders');
	const {
		isLoading,
		deleteReminder,
		remindersData,
		openSelectedRemider,
		remindersRequiredPermissions,
		isModalOpened,
		closeModal,
		openModal,
		isSubmitting,
		onSubmit,
		initialValues
	} = useReminders();
	const locale = useLocale();
	const {docs: reminders, totalDocs, page, totalPages} = remindersData || {};

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				headerSecondaryChildren={<RemindersHeaderActions handleCreate={openModal} />}
				searchResetConfig={{
					keepQueryParams: ['status', 'term'],
					keysToRevalidate: [REMINDERS_API_LINKS.REMINDERS_LIST_API]
				}}
			>
				<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
					{reminders?.map((item: IReminder) => (
						<KbListSecondaryCard
							t={t}
							title={getFieldTranslation({
								locale: locale,
								field: item?.action,
								translationKey: 'action' as keyof TranslationDetails
							})}
							subTitle={`${t('created_on')}: ${formatDate({dateString: item.created_at, locale})}`}
							item={{
								...item,
								canDeleted: !item?.deleted,
								canRestore: false
							}}
							key={item._id}
							allowedUserTypes={[]}
							onClickDeleteButton={() => deleteReminder({id: item._id})}
							actionsModalSchema={{
								type: 'danger',
								closeIcon: true
							}}
							onClickEditButton={() => openSelectedRemider({reminderItem: item})}
							icon={<IconBell stroke={1.5} size={20} />}
							requiredPermissions={remindersRequiredPermissions}
							titleSchema={{fw: 500, fz: 'md'}}
							subTitleSchema={{fw: 400, fz: 'md'}}
						/>
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>
			<ReminderFormModal
				opened={isModalOpened}
				onClose={closeModal}
				onSubmit={onSubmit}
				isSubmitting={isSubmitting}
				initialValues={initialValues}
			/>
		</>
	);
};
