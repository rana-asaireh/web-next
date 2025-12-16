'use client';

import {ReactNode} from 'react';
import {Box} from '@mantine/core';

/**
 * KbFormButtonWrapper component that wraps a KbButton inside a Box container.
 * Useful for form buttons with consistent wrapper styling.
 *
 * @param {ReactNode} children - The KbButton component to be wrapped
 * @returns {ReactNode} The wrapped KbButton component
 *
 * @example
 * ```tsx
 * <KbFormButtonWrapper>
 *   <KbButton schema={{
 *     label: 'Submit',
 *     type: 'submit',
 *     loading: isLoading
 *   }} />
 * </KbFormButtonWrapper>
 * ```
 */
export const KbFormButtonWrapper = ({children}: {children: ReactNode}): ReactNode => {
	return (
		<Box w={{base: '100%', md: '20%'}} maw={{base: '100%', md: '150px'}}>
			{children}
		</Box>
	);
};

export default KbFormButtonWrapper;
