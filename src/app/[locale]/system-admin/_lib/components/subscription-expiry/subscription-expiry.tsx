'use client';

import {Divider, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import React, {ReactNode} from 'react';
import {Group, Flex, Stack} from '@mantine/core';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {formatDate, getDaysDifference} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {ISubscriptionExpiry} from '@system-admin/_lib/models/subscription-expiry.interface';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SUBSCRIPTION_EXPIRY_PERMISSIONS} from '@/app/[locale]/system-admin/_lib/permissions/subscription-expiry.permission';
import {useCurrentUserContext} from '@providers/current-user-provider';
import SubscriptionDetailsCard from '@system-admin/_lib/components/subscription-expiry/subscription-details-card';
import {KbTruncatedText} from '@bloovo/web-core/ui';

const SubscriptionExpiry = (): ReactNode => {
	const locale = useLocale() as LanguagesAbbreviations;
	const t = useTranslations('settings');
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext();
	const subscriptionExpiryData = (websiteSettings?.subscription_expiry as ISubscriptionExpiry) || {};
	const {
		start_date: startDate,
		end_date: endDate,
		account_manager: {name, phone, email} = {}
	} = subscriptionExpiryData;

	return (
		<KbProtected
			{...SUBSCRIPTION_EXPIRY_PERMISSIONS.canViewSubscriptionExpiry({
				user,
				websiteSettings
			})}
		>
			<Flex
				justify="flex-start"
				direction={{base: 'column', md: 'row'}}
				align={{base: 'start', md: 'center'}}
				gap="md"
				style={{'--cutout-card-bg': 'var(--mantine-color-white)'}}
			>
				<SubscriptionDetailsCard>
					<Stack p={'sm'} gap={0}>
						<Text fw="bold" size="sm">
							{t('subscription_details')}
						</Text>
						<Divider w="123px" m={2} />
						<Group gap="xs">
							<Text size="xs">{t('start_date')}:</Text>
							<Text size="xs" c="dimmed">
								{formatDate({
									dateString: startDate,
									locale
								})}
							</Text>
						</Group>
						<Flex wrap="nowrap" gap="xs">
							<Text size="xs">{t('expiry_date')}:</Text>
							<Text size="xs" c="dimmed">
								{formatDate({
									dateString: endDate,
									locale
								})}
							</Text>
							<Text size="xs">
								(
								<Text component="span" c="red">
									{t('value_days_remaining', {
										value: getDaysDifference({endDate})
									})}
								</Text>
								)
							</Text>
						</Flex>
					</Stack>
				</SubscriptionDetailsCard>

				{/* ===== Account Manager ===== */}
				<Stack gap={0}>
					<Text fw="bold" size="sm">
						{t('account_manager')}
					</Text>
					<KbTruncatedText textSchema={{maw: 370, size: 'xs', c: 'dimmed'}} tooltipText={name}>
						{name}
					</KbTruncatedText>
					<Flex>
						<Flex wrap="nowrap" gap="xs">
							<Text size="xs">{t('mob')}:</Text>
							<Text size="xs" c="dimmed">
								{phone}
							</Text>
						</Flex>

						<Text size="xs" px={2}>
							|
						</Text>

						<Flex wrap="nowrap" gap="xs">
							<Text size="xs">{t('email')}:</Text>
							<KbTruncatedText textSchema={{maw: 210, size: 'xs', c: 'dimmed'}} tooltipText={email}>
								{email}
							</KbTruncatedText>
						</Flex>
					</Flex>
				</Stack>
			</Flex>
		</KbProtected>
	);
};

export default SubscriptionExpiry;
