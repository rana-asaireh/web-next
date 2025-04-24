import React, {ReactNode} from 'react';
import {Box, Grid, GridCol} from '@mantine/core';
import {useLocale} from 'next-intl';
import MainLayoutHeaderUserMenuMobileLanguageSelect from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-user-menu-mobile-language-select/main-layout-header-user-menu-mobile-language-select';
import JbImage from '@core/ui/components/jb-image/jb-image';
import JbButton from '@core/ui/components/jb-button/jb-button';
import ForEmployerJobseekerSwitchButton from '@users/_lib/components/main-layout/main-layout-header/for-employer-jobseeker-switch-button/for-employer-jobseeker-switch-button';
import primaryLogo from '@public/images/logos/primary-logo.webp';

import usePublicLayoutDrawer from './hooks/use-public-layout-drawer';

const PublicLayoutDrawer = ({
	children,
	onClose
}: {
	children: React.ReactNode;
	onClose?: () => void;
}): ReactNode => {
	const locale = useLocale();
	const {languages, shouldShowSwitchButton, closeButtonSchema} =
		usePublicLayoutDrawer();

	return (
		<Grid p="xl" mt="xxl" gutter="xl" data-autofocus>
			<GridCol>
				<Box w="30px" mb="30px">
					<JbImage
						schema={{
							src: primaryLogo.src
						}}
					/>
				</Box>
			</GridCol>
			<GridCol>{children}</GridCol>
			<GridCol>
				<MainLayoutHeaderUserMenuMobileLanguageSelect
					value={locale}
					data={languages}
				/>
			</GridCol>
			{!!shouldShowSwitchButton && (
				<GridCol>
					<ForEmployerJobseekerSwitchButton />
				</GridCol>
			)}
			<GridCol>
				<JbButton
					schema={closeButtonSchema}
					onClick={onClose}
				></JbButton>
			</GridCol>
		</Grid>
	);
};

export default PublicLayoutDrawer;
