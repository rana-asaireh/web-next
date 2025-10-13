import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SimpleGrid} from '@mantine/core';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import React from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {useReminders} from '@settings/_lib/hooks/reminders/use-reminders';
import {IconBell} from '@tabler/icons-react';
import {formatDate} from '@bloovo/web-core/utils';
import {IReminder} from '@settings/_lib/models/reminders.interface';
import {RemindersHeaderActions} from '@settings/_lib/components/reminders/reminders-header-actions';
import {ReminderFormModal} from '@settings/_lib/components/reminders/reminder-form-modal';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';

export const RemindersList = (): React.ReactElement => {
	const t = useTranslations('reminders');
	const {
		isLoading,
		deleteReminder,
		remindersData,
		updateReminder,
		remindersRequiredPermissions,
		isModalOpened,
		closeModal,
		openModal,
		isSubmitting,
		onSubmit,
		initialValues,
		getRemindersActionsList,
		selectedAction
	} = useReminders();
	const locale = useLocale();
	const lang = locale.toUpperCase() as LanguagesAbbreviations;
	const {docs: reminders, totalDocs, page, pages} = remindersData || {};

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				page={page}
				pages={pages}
				totalDocs={totalDocs}
				headerSecondaryChildren={
					<RemindersHeaderActions handleCreate={openModal} />
				}
				searchResetConfig={{keepQueryParams: ['status', 'term']}}
			>
				<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
					{reminders?.map((item: IReminder) => (
						<KbListSecondaryCard
							t={t}
							title={item.title}
							subTitle={`${t('created_on')} ${formatDate({dateString: item.created_at, locale})}`}
							item={{
								...item,
								name: item?.action?.translations?.[lang]
									?.action,
								canDeleted: true,
								canRestore: false
							}}
							key={item._id}
							allowedUserTypes={
								SETTINGS_OFFERS_PERMISSIONS.canViewRemindersSettingsPage()
									.allowedUserTypes!
							}
							onClickDeleteButton={() =>
								deleteReminder({id: item._id})
							}
							actionsModalSchema={{
								type: 'danger',
								closeIcon: true
							}}
							onClickEditButton={() =>
								updateReminder({reminderId: item._id})
							}
							icon={<IconBell stroke={1.5} size={20} />}
							requiredPermissions={remindersRequiredPermissions}
							titleSchema={{fw: 500}}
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
				getRemindersActionsList={getRemindersActionsList}
				selectedAction={selectedAction}
			/>
		</>
	);
};
