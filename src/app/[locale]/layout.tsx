import '@mantine/carousel/styles.css';
import '@mantine/charts/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/notifications/styles.css';
import 'react-international-phone/style.css';
import './globals.css';
import {DirectionProvider, MantineProvider} from '@mantine/core';
import {getMessages} from 'next-intl/server';
import {Formats, NextIntlClientProvider} from 'next-intl';
import {fsAlbert, roboto} from '@public/fonts/fonts';
import {Notifications} from '@mantine/notifications';
import {JSX} from 'react';
import KbToastTrigger from '@auth/_lib/utils/toast-trigger/toast-trigger';
import {UserProvider} from '@/providers/current-user-provider';
import FetchAdapters from '@core-adapter/_lib/components/fetch-adapters/fetch-adapters';
import appTheme from '@core-adapter/_lib/utils/mantine-adapter';
import '@mantine/core/styles.css';
import '@core-adapter/_lib/styles/general.css';
import {getDirection} from '@core-adapter/_lib/utils/general';
import {SocketProvider} from '@providers/socket-provider';
import {UserPermissionsProvider} from '@providers/user/user-permissions-provider';

export {generateMetadata} from '@core-adapter/_lib/utils/metadata';

export default async function RootLayout(
	props: Readonly<{
		children: React.ReactNode;
		params: {locale: string};
	}>
): Promise<JSX.Element> {
	const params = await props.params;

	const {locale} = params;

	const {children} = props;

	const messages = await getMessages();
	const nextIntlFormats: Partial<Formats> = {
		dateTime: {
			dayMonthYear: {
				day: 'numeric',
				month: 'long',
				year: 'numeric'
			},
			minuteSecond: {
				hour: 'numeric',
				minute: 'numeric'
			}
		}
	};

	return (
		<html
			lang={locale}
			dir={getDirection({locale})}
			className={`${roboto.className} ${fsAlbert.className}`}
			data-mantine-color-scheme="light"
		>
			<body>
				<NextIntlClientProvider
					messages={messages}
					formats={nextIntlFormats}
				>
					<MantineProvider theme={appTheme} forceColorScheme="light">
						<FetchAdapters>
							<DirectionProvider>
								<UserProvider>
									<UserPermissionsProvider>
										<SocketProvider>
											{children}
											<Notifications />
											<KbToastTrigger />
										</SocketProvider>
									</UserPermissionsProvider>
								</UserProvider>
							</DirectionProvider>
						</FetchAdapters>
					</MantineProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
