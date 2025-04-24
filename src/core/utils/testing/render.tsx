import React, {ReactElement} from 'react';
import {
	render as testingLibraryRender,
	RenderResult
} from '@testing-library/react';
import {MantineProvider} from '@mantine/core';

const AllProviders = ({children}: {children: React.ReactNode}) => {
	return <MantineProvider>{children}</MantineProvider>;
};

const renderWithMantineProvider = (ui: ReactElement): RenderResult => {
	return testingLibraryRender(ui, {wrapper: AllProviders});
};

export * from '@testing-library/react';
export {renderWithMantineProvider};
